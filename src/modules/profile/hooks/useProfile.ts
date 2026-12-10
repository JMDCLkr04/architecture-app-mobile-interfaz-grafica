import { useSessionStore } from '@/lib/session';
import { ROLE_LABELS } from '@/modules/profile/constants/profile.constants';

export function useProfile() {
  const session = useSessionStore((state) => state.session);

  return {
    fullName: session?.fullName ?? '',
    email: session?.email ?? '',
    roleLabels: (session?.roles ?? []).map((role) => ROLE_LABELS[role]),
  };
}
