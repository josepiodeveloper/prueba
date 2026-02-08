export interface User {
  id: number;
  name: string;
  username: string;
  avatar?: string;
}

export type NewUser = Omit<User, 'id'>;

export type UserUpdate = Partial<User> & { id: number };
