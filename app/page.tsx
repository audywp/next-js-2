import Link from 'next/link';

export default function Home() {
  return (
    <div className='flex flex-col gap-4'>
      <Link href={'/dashboard'}>Dashboard</Link>
      <Link href={'/profile'}>Profile</Link>
      <Link href={'/register'}>register</Link>
      <Link href={'/login'}>login</Link>
    </div>
  );
}
