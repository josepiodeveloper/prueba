import { getUsersServer } from '@/app/lib/services/users/user.server';
import UsersClient from '@/app/components/views/user/user.client';
import { User } from '@/app/lib/types';

export default async function UsersPage() {
  const initialUsers: User[] = await getUsersServer();
  
  return (
    <UsersClient initialUsers={initialUsers} />
  );
}
