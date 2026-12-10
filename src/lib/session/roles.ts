export const USER_ROLES = ['architect', 'resident'] as const;

export type UserRole = (typeof USER_ROLES)[number];

// Descarta los roles que la app no conoce; sin ningún rol válido no hay sesión.
export function toUserRoles(values: string[]): UserRole[] | null {
  const roles = values.filter((value): value is UserRole => USER_ROLES.some((role) => role === value));
  return roles.length > 0 ? roles : null;
}

export function isArchitect(roles: UserRole[]): boolean {
  return roles.includes('architect');
}
