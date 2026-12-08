import type { UserRole } from '@/lib/session/roles';

export interface Session {
  token: string;
  userId: string;
  roles: UserRole[];
  fullName: string;
  email: string;
}
