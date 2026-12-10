import { ApiError } from '@/lib/api/error';
import { useMutation } from '@tanstack/react-query';
import { loginAction, LoginPayload } from '../../actions/login.action';
import { LoginResponse } from '../../interfaces/login.response';
import { toUserRoles, useSessionStore } from '@/lib/session';

export const useLogin = () => {
  const signIn = useSessionStore((s) => s.signIn);

  return useMutation<LoginResponse, ApiError, LoginPayload>({
    mutationFn: loginAction,
    onSuccess: ({ token, user }) => signIn({
      token,
      userId: user.id,
      roles: toUserRoles(user.roles) ?? [],
      fullName: user.fullName,
      email: user.email,
    }),
  });
};
