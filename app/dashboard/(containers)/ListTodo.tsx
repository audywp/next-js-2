'use client';

import { useTodos } from '../hooks';

export default function ListTodo() {
  const { data, isLoading, isError } = useTodos();

  if (isLoading) return <div>loading ...</div>;
  return (
    <div>
      <h1>list todo</h1>
      <ul>
        {data?.data?.todos.map((todo: { id: string; title: string }) => {
          return <li key={todo.id}>{todo.title}</li>;
        })}
      </ul>
    </div>
  );
}
