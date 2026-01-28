'use client';

import { SubmitEvent, SubmitEventHandler, useState } from 'react';
import { useRegister } from '../hooks';

export default function InputRegister() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { isPending, isError, mutate } = useRegister();

  const handleName = (value: string) => {
    setName(value);
  };

  const handleEmail = (value: string) => {
    setEmail(value);
  };

  const handlePassword = (value: string) => {
    setPassword(value);
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutate({
      name: name,
      email: email,
      password: password,
    });
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className='flex flex-col gap-4 items-start'
      >
        <input
          placeholder='name'
          onChange={(e) => handleName(e.target.value)}
        />
        <input
          placeholder='email'
          type='email'
          onChange={(e) => handleEmail(e.target.value)}
        />
        <input
          placeholder='password'
          type='password'
          onChange={(e) => handlePassword(e.target.value)}
        />
        <input
          disabled={isPending}
          type='submit'
        />
        <p className='text-red-500'>{isError ? 'Terjadi Kesalahan' : ''}</p>
      </form>
    </div>
  );
}
