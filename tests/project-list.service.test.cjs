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
const { createElement } = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

const sourceRoot = path.resolve(__dirname, '../src');
let testDatabase;
globalThis.getProjectListTestDatabase = async () => testDatabase;
const sessionQueryClient = new QueryClient();
globalThis.sessionTestQueryClient = sessionQueryClient;
const secureStore = new Map();
globalThis.sessionTestSecureStore = secureStore;
let emitAppState;
globalThis.projectTestAppState = {
  currentState: 'active',
  addEventListener(_event, listener) {
    emitAppState = listener;
    return { remove() { emitAppState = undefined; } };
  },
};

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === '@/modules/projects/services/project-api.dependencies') {
      return {
        url: 'data:text/javascript,export const saveProject = async () => ({ data: { id: "p2" }, message: "Obra creada.", status: 201 })',
        shortCircuit: true,
      };
    }
    if (specifier === '@/modules/projects/services/project-list.dependencies') {
      return {
        url: 'data:text/javascript,export const refreshProjects = (...args) => globalThis.testRefreshProjects(...args)',
        shortCircuit: true,
      };
    }
    if (specifier === '@/lib/db') {
      return {
        url: 'data:text/javascript,export const getDatabase = globalThis.getProjectListTestDatabase',
        shortCircuit: true,
      };
    }
    if (specifier === '@/lib/queryClient') {
      return {
        url: 'data:text/javascript,export const queryClient = globalThis.sessionTestQueryClient',
        shortCircuit: true,
      };
    }
    if (specifier === 'expo-secure-store') {
      return {
        url: 'data:text/javascript,' + encodeURIComponent(`
          const values = globalThis.sessionTestSecureStore;
          export const setItemAsync = async (key, value) => values.set(key, value);
          export const deleteItemAsync = async (key) => values.delete(key);
        `),
        shortCircuit: true,
      };
    }
    if (specifier === 'react-native-toast-message') {
      return {
        url: 'data:text/javascript,export default { show: () => {} }',
        shortCircuit: true,
      };
    }
    if (specifier === 'react-native') {
      return {
        url: 'data:text/javascript,' + encodeURIComponent(`
          export const ActivityIndicator = 'progress', FlatList = 'div', Pressable = 'button';
          export const View = 'div', Text = 'span', StyleSheet = { create: (styles) => styles };
          export const Button = ({ title }) => title;
          export const AppState = globalThis.projectTestAppState, Platform = { OS: 'android' };
        `),
        shortCircuit: true,
      };
    }
    if (specifier.startsWith('@/')) {
      const target = path.join(sourceRoot, specifier.slice(2));
      const filename = fs.existsSync(target + '.ts') ? target + '.ts' : path.join(target, 'index.ts');
      return nextResolve(pathToFileURL(filename).href, context);
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.startsWith('file:') && /\.tsx?$/.test(url)) {
      const filename = fileURLToPath(url);
      const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
        compilerOptions: {
          module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX,
        },
        fileName: filename,
      });
      return { format: 'module', source: outputText, shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});

const { ApiError } = require('../src/lib/api/error.ts');
const { projectKeys } = require('../src/lib/query/keys/projects.keys.ts');
const { getSession, isSameSession, useSessionStore } = require('../src/lib/session/index.ts');
const { createRefreshProjects } = require('../src/modules/projects/services/refresh-projects.service.ts');
const { createProjects } = require('../src/lib/db/migrations/001-create-projects.ts');
const { migrateDbIfNeeded } = require('../src/lib/db/migrations/index.ts');
const { projectListRepository } = require('../src/modules/projects/repositories/project-list.repository.ts');
const { ProjectListContent } = require('../src/modules/projects/components/ProjectListContent.tsx');
const { projectRefreshOptions } = require('../src/modules/projects/hooks/queries/useRefreshProjects.ts');
const { projectCreationOptions } = require('../src/modules/projects/hooks/mutations/useCreateProject.ts');
const { initializeQueryFocus } = require('../src/lib/query/focus.ts');

const session = { userId: 'user-a', token: 'token-a' };
const previous = {
  projects: [{ id: 'p1', name: 'Obra', location: 'Manta', status: 'in_progress' }],
  lastSyncedAt: 100,
};
const initialSince = '2026-12-05T13:00:00.000Z';
const nextSince = '2026-12-05T14:00:00.000Z';

function batchFor(projects, mode = 'full', cutoff = nextSince) {
  return {
    mode,
    nextSince: cutoff,
    projects: projects.map((project) => ({ isActive: true, createdAt: initialSince, ...project })),
  };
}

async function applyProjects(userId, projects, canWrite = () => true) {
  const checkpoint = await projectListRepository.readCheckpoint(userId);
  return projectListRepository.applyChanges(userId, checkpoint, batchFor(projects), canWrite);
}

test('offers a local-read retry offline without offering a first-download retry', () => {
  const props = {
    status: 'in_progress',
    isLoading: false,
    isRefreshing: false,
    isRefreshPaused: true,
    readError: null,
    syncError: null,
    lastSyncedAt: null,
    refresh() {},
    onOpenProject() {},
  };
  const waitingForConnection = renderToStaticMarkup(createElement(ProjectListContent, props));
  assert.match(waitingForConnection, /Conéctate a internet/);
  assert.doesNotMatch(waitingForConnection, /Reintentar/);

  const localError = renderToStaticMarkup(createElement(ProjectListContent, {
    ...props, readError: new Error('No se pudieron leer los proyectos guardados.'),
  }));
  assert.match(localError, /No se pudieron leer los proyectos guardados/);
  assert.match(localError, /Reintentar/);
});

function setup(list) {
  let snapshot = previous;
  let current = true;
  const repository = {
    readCheckpoint: async () => initialSince,
    applyChanges: async (userId, since, batch, canWrite) => {
      assert.equal(userId, session.userId);
      assert.equal(since, initialSince);
      if (!canWrite()) return false;
      snapshot = { projects: batch.projects, lastSyncedAt: 200 };
      return true;
    },
    remove: async (userId, canWrite) => {
      assert.equal(userId, session.userId);
      if (!canWrite()) return false;
      snapshot = null;
      return true;
    },
  };
  const refreshProjects = createRefreshProjects({
    downloadChanges: async (since, signal) => batchFor(await list(since, signal)),
    repository,
    isSameSession: (candidate, signal) => current &&
      candidate.userId === session.userId && candidate.token === session.token && !signal?.aborted,
  });

  return {
    refreshProjects,
    readSnapshot: async () => snapshot,
    changeSession: () => { current = false; },
  };
}

test('publishes a confirmed empty list', async () => {
  const service = setup(async () => []);
  const result = await service.refreshProjects(session);
  assert.deepEqual(result, { status: 'saved' });
  assert.deepEqual(await service.readSnapshot(), { projects: [], lastSyncedAt: 200 });
});

test('preserves the snapshot on network, server, unauthorized or collection not found errors', async () => {
  for (const status of [undefined, 500, 401, 404]) {
    const error = new ApiError('Falló la descarga.', status);
    const service = setup(async () => { throw error; });
    await assert.rejects(service.refreshProjects(session), (cause) => cause === error);
    assert.deepEqual(await service.readSnapshot(), previous);
  }
});

test('removes the snapshot when the collection returns a confirmed 403', async () => {
  const error = new ApiError('Acceso denegado.', 403);
  const service = setup(async () => { throw error; });
  assert.deepEqual(await service.refreshProjects(session), { status: 'revoked', error });
  assert.equal(await service.readSnapshot(), null);
});

test('ignores a response after changing sessions', async () => {
  const { promise, resolve } = Promise.withResolvers();
  const request = Promise.withResolvers();
  const service = setup(() => {
    request.resolve();
    return promise;
  });
  const refresh = service.refreshProjects(session);

  await request.promise;
  service.changeSession();
  resolve([]);

  assert.deepEqual(await refresh, { status: 'discarded' });
  assert.deepEqual(await service.readSnapshot(), previous);
});

test('ignores a late 403 after cancellation', async () => {
  const { promise, reject } = Promise.withResolvers();
  const request = Promise.withResolvers();
  const service = setup(() => {
    request.resolve();
    return promise;
  });
  const controller = new AbortController();
  const refresh = service.refreshProjects(session, controller.signal);

  await request.promise;
  controller.abort();
  reject(new ApiError('Acceso denegado.', 403));

  assert.deepEqual(await refresh, { status: 'discarded' });
  assert.deepEqual(await service.readSnapshot(), previous);
});

test('reads locally offline, pauses the remote query and resumes on reconnect', { timeout: 3000 }, async (context) => {
  let downloads = 0;
  const service = setup(async () => {
    downloads += 1;
    return [];
  });
  const client = new QueryClient();
  const { promise, resolve } = Promise.withResolvers();
  useSessionStore.setState(session);
  globalThis.testRefreshProjects = service.refreshProjects;
  onlineManager.setOnline(false);
  client.mount();
  context.after(() => {
    client.clear();
    client.unmount();
    onlineManager.setOnline(true);
    useSessionStore.setState({ userId: null, token: null });
  });

  const local = await client.fetchQuery({
    queryKey: projectKeys.local(session.userId),
    queryFn: service.readSnapshot,
    networkMode: 'always',
  });
  assert.deepEqual(local, previous);

  const observer = new QueryObserver(client, projectRefreshOptions(client, session.userId));
  const unsubscribe = observer.subscribe((result) => {
    if (result.isSuccess) resolve(result.data);
  });
  context.after(unsubscribe);

  assert.equal(observer.getCurrentResult().isPaused, true);
  assert.equal(downloads, 0);
  onlineManager.setOnline(true);
  assert.equal((await promise).status, 'saved');
  assert.deepEqual((await service.readSnapshot()).projects, []);
  assert.equal(downloads, 1);
});

test('refreshes the list when the app returns to the foreground on the same connection', { timeout: 3000 }, async (context) => {
  const { focusManager, QueryClient, QueryObserver } = await import('@tanstack/react-query');
  const client = new QueryClient();
  const initial = Promise.withResolvers();
  const resumed = Promise.withResolvers();
  let downloads = 0;
  useSessionStore.setState(session);
  globalThis.testRefreshProjects = async () => {
    downloads += 1;
    return { status: 'saved' };
  };
  initializeQueryFocus();
  client.mount();
  const observer = new QueryObserver(client, projectRefreshOptions(client, session.userId));
  const unsubscribe = observer.subscribe((result) => {
    if (!result.isSuccess || result.isFetching) return;
    if (downloads === 1) initial.resolve();
    if (downloads === 2) resumed.resolve();
  });
  context.after(() => {
    unsubscribe();
    client.clear();
    client.unmount();
    focusManager.setEventListener(() => undefined);
    focusManager.setFocused(undefined);
    useSessionStore.setState({ userId: null, token: null });
  });

  await initial.promise;
  emitAppState('background');
  assert.equal(downloads, 1);
  emitAppState('active');
  await resumed.promise;
  assert.equal(downloads, 2);
});

test('starts a fresh download after creating a project during the initial sync', { timeout: 3000 }, async (context) => {
  const client = new QueryClient();
  const first = Promise.withResolvers();
  const releaseFirst = Promise.withResolvers();
  const second = Promise.withResolvers();
  let downloads = 0;
  useSessionStore.setState(session);
  globalThis.testRefreshProjects = async () => {
    downloads += 1;
    if (downloads === 1) {
      first.resolve();
      await releaseFirst.promise;
      return { status: 'discarded' };
    }
    second.resolve();
    return { status: 'saved' };
  };
  const observer = new QueryObserver(client, projectRefreshOptions(client, session.userId));
  const unsubscribe = observer.subscribe(() => {});
  context.after(() => {
    releaseFirst.resolve();
    unsubscribe();
    client.clear();
    useSessionStore.setState({ userId: null, token: null });
  });

  await first.promise;
  await client.getMutationCache().build(client, projectCreationOptions(client)).execute({});
  await second.promise;
  assert.equal(downloads, 2);
});

test('invalidates an old local snapshot when a committed refresh is cancelled', async (context) => {
  const client = new QueryClient();
  const key = projectKeys.local(session.userId);
  const controller = new AbortController();
  useSessionStore.setState(session);
  context.after(() => {
    client.clear();
    useSessionStore.setState({ userId: null, token: null });
  });
  client.setQueryData(key, previous);

  const saved = { projects: [], lastSyncedAt: 200 };
  globalThis.testRefreshProjects = createRefreshProjects({
    downloadChanges: async () => batchFor([]),
    repository: {
      readCheckpoint: async () => initialSince,
      applyChanges: async () => {
        controller.abort();
        return true;
      },
    },
    isSameSession,
  });
  const { queryFn } = projectRefreshOptions(client, session.userId);
  assert.deepEqual(await queryFn({ signal: controller.signal }), { status: 'saved' });
  assert.deepEqual(await client.fetchQuery({
    queryKey: key, queryFn: async () => saved, networkMode: 'always', staleTime: Infinity,
  }), saved);
});

test('clears cached projects on forbidden even if local cleanup fails', async (context) => {
  const client = new QueryClient();
  const key = projectKeys.local(session.userId);
  const error = new ApiError('Acceso denegado.', 403);
  const cleanupError = new Error('SQLite');
  useSessionStore.setState(session);
  context.after(() => {
    client.clear();
    useSessionStore.setState({ userId: null, token: null });
  });
  client.setQueryData(key, previous);

  const checkpoints = [];
  globalThis.testRefreshProjects = createRefreshProjects({
    downloadChanges: async (checkpoint) => {
      checkpoints.push(checkpoint);
      throw error;
    },
    repository: {
      readCheckpoint: async () => initialSince,
      remove: async () => { throw cleanupError; },
    },
    isSameSession,
  });
  const { queryFn } = projectRefreshOptions(client, session.userId);
  const args = { signal: new AbortController().signal };
  const revoked = await queryFn(args);
  assert.equal(revoked.status, 'revoked');
  assert.equal(revoked.error.status, 403);
  assert.equal(revoked.error.cause, cleanupError);
  assert.match(revoked.error.message, /No se pudo borrar la copia local/);
  assert.equal(client.getQueryData(key), null);
  await queryFn(args);
  assert.deepEqual(checkpoints, [initialSince, null]);
});

function sqliteAdapter(sqlite) {
  return {
    execAsync: async (sql) => sqlite.exec(sql),
    runAsync: async (sql, ...parameters) => sqlite.prepare(sql).run(...parameters),
    getAllAsync: async (sql, ...parameters) => sqlite.prepare(sql).all(...parameters),
    getFirstAsync: async (sql, ...parameters) => sqlite.prepare(sql).get(...parameters) ?? null,
    withTransactionAsync(write) {
      return this.withExclusiveTransactionAsync(write);
    },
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
  await migrateDbIfNeeded(testDatabase);

  const [active] = previous.projects;
  const completed = { ...active, id: 'p2', status: 'completed' };
  const read = (userId, status) => client.fetchQuery({
    queryKey: projectKeys.local(userId, status),
    queryFn: () => projectListRepository.read(userId, status),
    networkMode: 'always',
    staleTime: Infinity,
  });

  assert.equal(await projectListRepository.read('user-a', 'completed'), null);
  assert.equal(await applyProjects('user-a', [active]), true);
  const { lastSyncedAt } = await read('user-a', 'in_progress');
  await applyProjects('user-b', [completed]);

  assert.deepEqual(await read('user-a', 'in_progress'), { projects: [active], lastSyncedAt });
  assert.deepEqual(await read('user-a', 'completed'), { projects: [], lastSyncedAt });
  assert.deepEqual((await read('user-b', 'completed')).projects, [completed]);

  await applyProjects('user-a', [completed]);
  await client.invalidateQueries({ queryKey: projectKeys.localLists('user-a') });

  assert.deepEqual((await read('user-a', 'in_progress')).projects, []);
  assert.deepEqual((await read('user-a', 'completed')).projects, [completed]);
  assert.equal(client.getQueryState(projectKeys.local('user-b', 'completed')).isInvalidated, false);
});

test('SQLite rolls back an incomplete replacement and isolates accounts', async (context) => {
  const sqlite = new DatabaseSync(':memory:');
  context.after(() => sqlite.close());
  testDatabase = sqliteAdapter(sqlite);
  await migrateDbIfNeeded(testDatabase);
  const canWrite = () => true;
  const projects = previous.projects;

  assert.equal(await projectListRepository.read('user-a'), null);
  await applyProjects('user-a', projects, canWrite);
  await applyProjects('user-b', projects, canWrite);
  await assert.rejects(projectListRepository.applyChanges(
    'user-a', nextSince,
    batchFor([{ ...projects[0], name: 'Changed' }, { ...projects[0], status: 'invalid' }], 'delta', '2026-12-05T15:00:00.000Z'),
    canWrite,
  ));
  assert.deepEqual((await projectListRepository.read('user-a')).projects, projects);
  assert.equal(await projectListRepository.readCheckpoint('user-a'), nextSince);

  let checks = 0;
  assert.equal(await applyProjects('user-a', [], () => ++checks < 3), false);
  assert.deepEqual((await projectListRepository.read('user-a')).projects, projects);

  await applyProjects('user-a', [], canWrite);
  assert.deepEqual((await projectListRepository.read('user-a')).projects, []);
  assert.deepEqual((await projectListRepository.read('user-b')).projects, projects);
});

test('recovers an invalid checkpoint with a full download and preserves the snapshot until it succeeds', async (context) => {
  const sqlite = new DatabaseSync(':memory:');
  context.after(() => sqlite.close());
  testDatabase = sqliteAdapter(sqlite);
  await migrateDbIfNeeded(testDatabase);
  await applyProjects(session.userId, previous.projects);
  sqlite.prepare('UPDATE project_list_downloads SET sync_since = ? WHERE owner_id = ?')
    .run('invalid', session.userId);
  const updatedProject = { ...previous.projects[0], name: 'Obra actualizada' };
  const networkError = new ApiError('No se pudo conectar.');
  let isOnline = false;
  const refresh = createRefreshProjects({
    downloadChanges: async (checkpoint) => {
      assert.equal(checkpoint, null);
      if (!isOnline) throw networkError;
      return batchFor([updatedProject]);
    },
    repository: projectListRepository,
    isSameSession: () => true,
  });

  await assert.rejects(refresh(session), (error) => error === networkError);
  assert.deepEqual((await projectListRepository.read(session.userId)).projects, previous.projects);

  isOnline = true;
  assert.deepEqual(await refresh(session), { status: 'saved' });
  assert.deepEqual((await projectListRepository.read(session.userId)).projects, [updatedProject]);
  assert.equal(await projectListRepository.readCheckpoint(session.userId), nextSince);
});

test('logout clears the account, its checkpoint and Query cache while discarding an in-flight refresh', async (context) => {
  const sqlite = new DatabaseSync(':memory:');
  context.after(() => sqlite.close());
  testDatabase = sqliteAdapter(sqlite);
  await migrateDbIfNeeded(testDatabase);
  await applyProjects('user-a', previous.projects);
  await applyProjects('user-b', previous.projects);
  await useSessionStore.getState().setSession(session);
  sessionQueryClient.setQueryData(projectKeys.local(session.userId), previous);
  const requestStarted = Promise.withResolvers();
  const response = Promise.withResolvers();
  const refresh = createRefreshProjects({
    downloadChanges: () => {
      requestStarted.resolve();
      return response.promise;
    },
    repository: projectListRepository,
    isSameSession,
  });
  const syncing = refresh(session);
  await requestStarted.promise;

  const logout = useSessionStore.getState().logout();
  assert.equal(useSessionStore.getState().logout(), logout);
  await logout;
  response.resolve(batchFor(previous.projects));

  assert.deepEqual(await syncing, { status: 'discarded' });
  assert.equal(getSession(), null);
  assert.equal(secureStore.size, 0);
  assert.equal(sessionQueryClient.getQueryData(projectKeys.local(session.userId)), undefined);
  assert.equal(await projectListRepository.read('user-a'), null);
  assert.equal(await projectListRepository.readCheckpoint('user-a'), null);
  assert.deepEqual((await projectListRepository.read('user-b')).projects, previous.projects);
});

test('migrates a cached list and applies only changes while keeping inactive project rows', async (context) => {
  const sqlite = new DatabaseSync(':memory:');
  context.after(() => sqlite.close());
  testDatabase = sqliteAdapter(sqlite);
  await createProjects(testDatabase);

  const userId = 'user-a';
  sqlite.exec(`
    INSERT INTO project_list_downloads (owner_id, refreshed_at) VALUES ('user-a', 100);
    INSERT INTO projects VALUES ('user-a', 'old-a', 'First legacy project', 'Manta', 'in_progress', 0);
    INSERT INTO projects VALUES ('user-a', 'old-z', 'Second legacy project', 'Manta', 'in_progress', 1);
    PRAGMA user_version = 1;
  `);
  await migrateDbIfNeeded(testDatabase);
  assert.equal(await projectListRepository.readCheckpoint(userId), null);
  assert.deepEqual((await projectListRepository.read(userId)).projects.map(({ id }) => id), ['old-a', 'old-z']);
  assert.ok(!sqlite.prepare('PRAGMA table_info(projects)').all().some(({ name }) => name === 'list_position'));

  const [project] = previous.projects;
  const untouched = { ...project, id: 'p2' };
  await applyProjects(userId, [project, untouched]);
  const afterDelta = '2026-12-05T15:00:00.000Z';
  const newest = { ...project, id: 'p3', createdAt: afterDelta };
  const delta = batchFor([{ ...project, isActive: false }, newest], 'delta', afterDelta);
  await projectListRepository.applyChanges(userId, nextSince, delta, () => true);

  const rows = sqlite.prepare('SELECT id, is_active FROM projects ORDER BY id').all();
  assert.deepEqual(rows.map(({ id, is_active }) => [id, is_active]), [
    ['old-a', 0], ['old-z', 0], ['p1', 0], ['p2', 1], ['p3', 1],
  ]);
  assert.deepEqual((await projectListRepository.read(userId)).projects.map(({ id }) => id), ['p3', 'p2']);
  assert.equal(await projectListRepository.applyChanges(userId, nextSince, batchFor([]), () => true), false);

  const empty = batchFor([], 'delta', '2026-12-05T16:00:00.000Z');
  await projectListRepository.applyChanges(userId, afterDelta, empty, () => true);
  assert.equal((await projectListRepository.read(userId)).projects.length, 2);
  assert.equal(await projectListRepository.readCheckpoint(userId), empty.nextSince);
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
  await migrateDbIfNeeded(testDatabase);
  await applyProjects('user-a', previous.projects);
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
