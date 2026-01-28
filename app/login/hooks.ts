'use client';

import { useMutation } from '@tanstack/react-query';
import { doLogin } from './api';
import { ILoginBody } from './type';
import { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';

export const useLogin = () => {
  const router = useRouter();
  return useMutation<{ data: { token: string } }, AxiosError, ILoginBody>({
    mutationFn: (body) => doLogin(body),
    onSuccess: (data) => {
      router.push('/dashboard');
      localStorage.setItem('access_token', data.data.token);
    },
  });
};
