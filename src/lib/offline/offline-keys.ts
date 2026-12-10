// Una clave por consulta guardada; cada usuario tiene sus propias copias (owner_id).
export const offlineKeys = {
  projects: () => 'projects',
  assignedProjects: () => 'assigned-projects',
  progressSummary: (projectId: string) => `progress-summary:${projectId}`,
  recordableItems: (projectId: string) => `recordable-items:${projectId}`,
};
