import { useMutation } from '@tanstack/react-query';

import { toUserRoles, useSessionStore } from '@/lib/session';
import { loginAction } from '@/modules/auth/actions/login.action';

export function useLogin() {
  const signIn = useSessionStore((state) => state.signIn);

  return useMutation({
    mutationFn: loginAction,
    onSuccess: ({ token, user }) => signIn({
      token,
      userId: user.id,
      roles: toUserRoles(user.roles) ?? [],
      fullName: user.fullName,
      email: user.email,
    }),
  });
}
