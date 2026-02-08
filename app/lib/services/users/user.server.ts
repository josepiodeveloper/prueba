import { User } from '@/app/lib/types';
import { API_BASE_URL } from '../config/api';
import { generateAvatarGradient } from '@/app/lib/utils/avatar';

export async function getUsersServer(): Promise<User[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/users`, { next: { revalidate: 3600 } });
    
    if (!response.ok) {
      throw new Error(`Error en la petición: ${response.statusText}`);
    }
    
    const users = await response.json();
    return users.map((user: User) => enrichUserData(user));
  } catch (error) {
    console.error('Error fetching users server-side:', error);
    return [];
  }
}

function enrichUserData(user: User): User {
  return {
    ...user,
    avatar: user.avatar || generateAvatarGradient(user.name)
  };
}
