import { User, NewUser, UserUpdate } from '@/app/lib/types';
import { fetchApi } from '../config/api';
import { generateAvatarGradient } from '@/app/lib/utils/avatar';

const USERS_STORAGE_KEY = 'app_users';
const LAST_ID_KEY = 'app_last_user_id';

let lastId = 10;

function saveUsersToStorage(users: User[]): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }
}

function getUsersFromStorage(): User[] | null {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(USERS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  }
  return null;
}

function updateLastId(id: number): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(LAST_ID_KEY, id.toString());
    lastId = id;
  }
}

function initLastId(): void {
  if (typeof window !== 'undefined') {
    const storedId = localStorage.getItem(LAST_ID_KEY);
    if (storedId) {
      lastId = parseInt(storedId, 10);
    }
  }
}

export async function getUsers(): Promise<User[]> {
  const storedUsers = getUsersFromStorage();
  
  if (storedUsers) {
    return storedUsers;
  }
  
  try {
    const users = await fetchApi<User[]>('/users');
    saveUsersToStorage(users);
    return users;
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
}

export async function getUser(id: number): Promise<User> {
  const user = await fetchApi<User>(`/users/${id}`);
  return user
}

export async function createUser(userData: NewUser): Promise<User> {
  initLastId();
  
  const avatarColor = generateAvatarGradient(userData.name);
  
  lastId++;
  updateLastId(lastId);
  
  const newUser: User = {
    id: lastId,
    name: userData.name,
    username: userData.username,
    avatar: avatarColor
  };
  
  const existingUsers = getUsersFromStorage() || [];
  const updatedUsers = [newUser, ...existingUsers];
  saveUsersToStorage(updatedUsers);
  
  return newUser;
}

export async function updateUser(userData: UserUpdate): Promise<User> {
  const avatarColor = userData.name ? generateAvatarGradient(userData.name) : undefined;
  
  
  const updatedUser = {
    ...userData,
    avatar: avatarColor || userData.avatar
  } as User;
  
  const existingUsers = getUsersFromStorage() || [];
  const updatedUsers = existingUsers.map(user => 
    user.id === updatedUser.id ? updatedUser : user
  );
  saveUsersToStorage(updatedUsers);
  
  return updatedUser;
}

export async function deleteUser(id: number): Promise<void> {
  const existingUsers = getUsersFromStorage() || [];
  const updatedUsers = existingUsers.filter(user => user.id !== id);
  saveUsersToStorage(updatedUsers);
  
  return;
}

export async function resetUsers(): Promise<User[]> {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(USERS_STORAGE_KEY);
    localStorage.removeItem(LAST_ID_KEY);
    lastId = 10;
  }
  
  const users = await fetchApi<User[]>('/users');
  saveUsersToStorage(users);
  return users;
}
