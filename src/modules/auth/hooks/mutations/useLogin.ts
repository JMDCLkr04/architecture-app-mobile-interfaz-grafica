import { useMutation } from '@tanstack/react-query';

import { toUserRoles, useSessionStore } from '@/lib/session';
import { loginAction } from '@/modules/auth/actions/login.action';
import type { LoginPayload } from '@/modules/auth/actions/login.action';

const NO_ROLE_MESSAGE = 'Tu cuenta no tiene un rol habilitado para usar la app.';

export function useLogin() {
  const signIn = useSessionStore((state) => state.signIn);

  return useMutation({
    // Sin un rol conocido no se guarda la sesión: el usuario no tendría ninguna pantalla disponible.
    mutationFn: async (payload: LoginPayload) => {
      const { token, user } = await loginAction(payload);
      const roles = toUserRoles(user.roles);
      if (!roles) throw new Error(NO_ROLE_MESSAGE);

      await signIn({ token, userId: user.id, roles, fullName: user.fullName, email: user.email });
    },
    meta: { showsErrorInline: true },
  });
}
