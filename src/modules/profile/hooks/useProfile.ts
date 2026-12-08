import { useSessionStore } from '@/lib/session';
import { ROLE_LABELS } from '@/modules/profile/constants/profile.constants';

export function useProfile() {
  const fullName = useSessionStore((state) => state.fullName);
  const email = useSessionStore((state) => state.email);
  const roles = useSessionStore((state) => state.roles);
  const logout = useSessionStore((state) => state.logout);

  return {
    fullName: fullName ?? '',
    email: email ?? '',
    roleLabels: roles.map((role) => ROLE_LABELS[role]),
    logout,
  };
}
