const assert = require('node:assert/strict');
const fs = require('node:fs');
const { registerHooks } = require('node:module');
const { spawnSync } = require('node:child_process');
const os = require('node:os');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { test } = require('node:test');
const { fileURLToPath, pathToFileURL } = require('node:url');
const ts = require('typescript');
const { onlineManager, QueryClient, QueryObserver } = require('@tanstack/react-query');

const sourceRoot = path.resolve(__dirname, '../src');
let testDatabase;
globalThis.getProjectListTestDatabase = async () => testDatabase;

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === '@/lib/db') {
      return {
        url: 'data:text/javascript,export const getDatabase = globalThis.getProjectListTestDatabase',
        shortCircuit: true,
      };
    }
    if (specifier.startsWith('@/')) {
      const filename = path.join(sourceRoot, specifier.slice(2) + '.ts');
      return nextResolve(pathToFileURL(filename).href, context);
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.startsWith('file:') && url.endsWith('.ts')) {
      const filename = fileURLToPath(url);
      const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
        fileName: filename,
      });
      return { format: 'module', source: outputText, shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});

const { ApiError } = require('../src/lib/api/error.ts');
const { projectKeys } = require('../src/lib/query/keys/projects.keys.ts');
const { createProjectListService } = require('../src/modules/projects/services/project-list.service.ts');
const { createProjects } = require('../src/lib/db/migrations/001-create-projects.ts');
const { projectListRepository } = require('../src/modules/projects/repositories/project-list.repository.ts');

const session = { userId: 'user-a', token: 'token-a' };
const previous = {
  projects: [{ id: 'p1', name: 'Obra', location: 'Manta', status: 'in_progress' }],
  lastSyncedAt: 100,
};

function setup(list) {
  let snapshot = previous;
  let current = true;
  const repository = {
    read: async () => snapshot,
    replace: async (userId, projects, canWrite) => {
      assert.equal(userId, session.userId);
      if (!canWrite()) return null;
      snapshot = { projects, lastSyncedAt: 200 };
      return snapshot.lastSyncedAt;
    },
    remove: async (userId, canWrite) => {
      assert.equal(userId, session.userId);
      if (!canWrite()) return false;
      snapshot = null;
      return true;
    },
  };
  const service = createProjectListService({
    list,
    repository,
    isSameSession: (candidate, signal) => current && candidate === session && !signal?.aborted,
  });

  return { ...service, changeSession: () => { current = false; } };
}

test('publishes a confirmed empty list', async () => {
  const service = setup(async () => []);
  const result = await service.refreshProjects(session);
  assert.deepEqual(result, { status: 'updated', lastSyncedAt: 200 });
  assert.deepEqual(await service.readProjects(session.userId), { projects: [], lastSyncedAt: 200 });
});

test('preserves the snapshot on network, server, unauthorized or collection not found errors', async () => {
  for (const status of [undefined, 500, 401, 404]) {
    const error = new ApiError('Falló la descarga.', status);
    const service = setup(async () => { throw error; });
    await assert.rejects(service.refreshProjects(session), (cause) => cause === error);
    assert.deepEqual(await service.readProjects(session.userId), previous);
  }
});

test('removes the snapshot when the collection returns a confirmed 403', async () => {
  const error = new ApiError('Acceso denegado.', 403);
  const service = setup(async () => { throw error; });
  assert.deepEqual(await service.refreshProjects(session), { status: 'revoked', error });
  assert.equal(await service.readProjects(session.userId), null);
});

test('ignores a response after changing sessions', async () => {
  const { promise, resolve } = Promise.withResolvers();
  const service = setup(() => promise);
  const refresh = service.refreshProjects(session);

  service.changeSession();
  resolve([]);

  assert.deepEqual(await refresh, { status: 'stale' });
  assert.deepEqual(await service.readProjects(session.userId), previous);
});

test('ignores a late 403 after cancellation', async () => {
  const { promise, reject } = Promise.withResolvers();
  const service = setup(() => promise);
  const controller = new AbortController();
  const refresh = service.refreshProjects(session, controller.signal);

  controller.abort();
  reject(new ApiError('Acceso denegado.', 403));

  assert.deepEqual(await refresh, { status: 'stale' });
  assert.deepEqual(await service.readProjects(session.userId), previous);
});

test('reads locally offline, pauses the remote query and resumes on reconnect', { timeout: 3000 }, async (context) => {
  let downloads = 0;
  const service = setup(async () => {
    downloads += 1;
    return [];
  });
  const client = new QueryClient();
  const { promise, resolve } = Promise.withResolvers();
  onlineManager.setOnline(false);
  client.mount();
  context.after(() => {
    client.clear();
    client.unmount();
    onlineManager.setOnline(true);
  });

  const local = await client.fetchQuery({
    queryKey: projectKeys.local(session.userId),
    queryFn: () => service.readProjects(session.userId),
    networkMode: 'always',
  });
  assert.deepEqual(local, previous);

  const observer = new QueryObserver(client, {
    queryKey: projectKeys.refresh(session.userId),
    queryFn: ({ signal }) => service.refreshProjects(session, signal),
  });
  const unsubscribe = observer.subscribe((result) => {
    if (result.isSuccess) resolve(result.data);
  });
  context.after(unsubscribe);

  assert.equal(observer.getCurrentResult().isPaused, true);
  assert.equal(downloads, 0);
  onlineManager.setOnline(true);
  assert.equal((await promise).status, 'updated');
  assert.deepEqual((await service.readProjects(session.userId)).projects, []);
  assert.equal(downloads, 1);
});

function sqliteAdapter(sqlite) {
  return {
    execAsync: async (sql) => sqlite.exec(sql),
    runAsync: async (sql, ...parameters) => sqlite.prepare(sql).run(...parameters),
    getAllAsync: async (sql, ...parameters) => sqlite.prepare(sql).all(...parameters),
    async withExclusiveTransactionAsync(write) {
      sqlite.exec('BEGIN IMMEDIATE');
      try {
        await write(this);
        sqlite.exec('COMMIT');
      } catch (error) {
        sqlite.exec('ROLLBACK');
        throw error;
      }
    },
  };
}

test('reads and caches each status separately after one download per account', async (context) => {
  const sqlite = new DatabaseSync(':memory:');
  const client = new QueryClient();
  context.after(() => {
    client.clear();
    sqlite.close();
  });
  testDatabase = sqliteAdapter(sqlite);
  await createProjects(testDatabase);

  const [active] = previous.projects;
  const completed = { ...active, id: 'p2', status: 'completed' };
  const read = (userId, status) => client.fetchQuery({
    queryKey: projectKeys.local(userId, status),
    queryFn: () => projectListRepository.read(userId, status),
    networkMode: 'always',
    staleTime: Infinity,
  });

  assert.equal(await projectListRepository.read('user-a', 'completed'), null);
  const lastSyncedAt = await projectListRepository.replace('user-a', [active], () => true);
  await projectListRepository.replace('user-b', [completed], () => true);

  assert.deepEqual(await read('user-a', 'in_progress'), { projects: [active], lastSyncedAt });
  assert.deepEqual(await read('user-a', 'completed'), { projects: [], lastSyncedAt });
  assert.deepEqual((await read('user-b', 'completed')).projects, [completed]);

  await projectListRepository.replace('user-a', [completed], () => true);
  await client.invalidateQueries({ queryKey: projectKeys.localLists('user-a') });

  assert.deepEqual((await read('user-a', 'in_progress')).projects, []);
  assert.deepEqual((await read('user-a', 'completed')).projects, [completed]);
  assert.equal(client.getQueryState(projectKeys.local('user-b', 'completed')).isInvalidated, false);
});

test('SQLite rolls back an incomplete replacement and isolates accounts', async (context) => {
  const sqlite = new DatabaseSync(':memory:');
  context.after(() => sqlite.close());
  testDatabase = sqliteAdapter(sqlite);
  await createProjects(testDatabase);
  const canWrite = () => true;
  const projects = previous.projects;

  assert.equal(await projectListRepository.read('user-a'), null);
  await projectListRepository.replace('user-a', projects, canWrite);
  await projectListRepository.replace('user-b', projects, canWrite);
  await assert.rejects(projectListRepository.replace('user-a', [...projects, ...projects], canWrite));
  assert.deepEqual((await projectListRepository.read('user-a')).projects, projects);

  let checks = 0;
  assert.equal(await projectListRepository.replace('user-a', [], () => ++checks < 3), null);
  assert.deepEqual((await projectListRepository.read('user-a')).projects, projects);

  await projectListRepository.replace('user-a', [], canWrite);
  assert.deepEqual((await projectListRepository.read('user-a')).projects, []);
  assert.deepEqual((await projectListRepository.read('user-b')).projects, projects);
});

test('an interrupted SQLite transaction leaves the committed snapshot on disk', async (context) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'project-list-'));
  const databasePath = path.join(directory, 'architecture.db');
  context.after(() => {
    for (const file of fs.readdirSync(directory)) fs.unlinkSync(path.join(directory, file));
    fs.rmdirSync(directory);
  });

  const sqlite = new DatabaseSync(databasePath);
  sqlite.exec('PRAGMA journal_mode = WAL');
  testDatabase = sqliteAdapter(sqlite);
  await createProjects(testDatabase);
  await projectListRepository.replace('user-a', previous.projects, () => true);
  sqlite.close();

  const child = spawnSync(process.execPath, ['-e', `
    const { DatabaseSync } = require('node:sqlite');
    const db = new DatabaseSync(process.argv[1]);
    db.exec("BEGIN IMMEDIATE; DELETE FROM projects WHERE owner_id = 'user-a'");
    process.exit(42);
  `, databasePath]);
  assert.equal(child.status, 42, child.stderr.toString());

  const reopened = new DatabaseSync(databasePath);
  try {
    testDatabase = sqliteAdapter(reopened);
    assert.deepEqual((await projectListRepository.read('user-a')).projects, previous.projects);
  } finally {
    reopened.close();
  }
});
