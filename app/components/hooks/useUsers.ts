'use client';

import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import { User, NewUser } from '@/app/lib/types';
import { createUser, deleteUser, getUsers, resetUsers, updateUser } from '@/app/lib/services';

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  
  const setInitialUsers = useCallback((initialUsers: User[]) => {
    const getUsersFromStorage = (): User[] | null => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('app_users');
        return stored ? JSON.parse(stored) : null;
      }
      return null;
    };
    const storedUsers = getUsersFromStorage();
    
    if (storedUsers && storedUsers.length > 0) {
      setUsers(storedUsers);
    } else if (initialUsers.length > 0) {
      setUsers(initialUsers);
    }
    
    setIsLoading(false);
  }, []);

  const fetchUsers = useCallback(async () => {
    try {
      setIsLoading(true);
      const fetchedUsers = await getUsers();
      setUsers(fetchedUsers);
      return fetchedUsers;
    } catch (err) {
      toast.error('Error al cargar los usuarios. Por favor, intente nuevamente.');
      console.error('Error fetching users:', err);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleCreate = useCallback(async (userData: NewUser) => {
    try {
      const newUser = await createUser(userData);
      setUsers((prevUsers) => [newUser, ...prevUsers]);
      toast.success('Usuario creado exitosamente');
      return newUser;
    } catch (err) {
      toast.error('Error al crear el usuario. Por favor, intente nuevamente.');
      console.error('Error creating user:', err);
      throw err;
    }
  }, []);

  const handleUpdate = useCallback(async (userData: NewUser) => {
    if (!editingUser) return null;
    
    try {
      const updatedUser = await updateUser({
        ...userData,
        id: editingUser.id
      });
      
      setUsers((prevUsers) => 
        prevUsers.map((user) => (user.id === editingUser.id ? updatedUser : user))
      );
      
      setEditingUser(null);
      toast.success('Usuario actualizado exitosamente');
      return updatedUser;
    } catch (err) {
      toast.error('Error al actualizar el usuario. Por favor, intente nuevamente.');
      console.error('Error updating user:', err);
      throw err;
    }
  }, [editingUser]);

  const handleDelete = useCallback(async (id: number) => {
    try {
      await deleteUser(id);
      setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
      toast.success('Usuario eliminado exitosamente');
    } catch (err) {
      toast.error('Error al eliminar el usuario. Por favor, intente nuevamente.');
      console.error('Error deleting user:', err);
      throw err;
    }
  }, []);

  const handleEdit = useCallback((user: User) => {
    setEditingUser(user);
  }, []);

  const handleCancel = useCallback(() => {
    setEditingUser(null);
  }, []);

  const handleFormSubmit = useCallback((data: NewUser) => {
    if (editingUser) {
      return handleUpdate(data);
    } else {
      return handleCreate(data);
    }
  }, [editingUser, handleUpdate, handleCreate]);

  const handleReset = useCallback(async () => {
    try {
      setIsLoading(true);
      const freshUsers = await resetUsers();
      setUsers(freshUsers);
      toast.success('Datos restaurados desde el servidor exitosamente');
      return freshUsers;
    } catch (err) {
      toast.error('Error al restaurar los datos. Por favor, intente nuevamente.');
      console.error('Error resetting users:', err);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    users,
    isLoading,
    editingUser,
    
    fetchUsers,
    handleCreate,
    handleUpdate,
    handleDelete,
    handleEdit,
    handleCancel,
    handleFormSubmit,
    handleReset,
    setInitialUsers
  };
}
