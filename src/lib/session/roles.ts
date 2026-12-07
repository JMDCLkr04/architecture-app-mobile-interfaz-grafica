export const USER_ROLES = ['architect', 'resident'] as const;

export type UserRole = (typeof USER_ROLES)[number];

const isUserRole = (value: unknown): value is UserRole =>
  USER_ROLES.some((role) => role === value);

export function toUserRoles(values: unknown): UserRole[] | null {
  if (!Array.isArray(values)) return null;

  const roles = values.filter(isUserRole);
  return roles.length > 0 ? roles : null;
}

export function isArchitect(roles: UserRole[]): boolean {
  return roles.includes('architect');
}
