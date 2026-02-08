'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUserPlus, FiSearch, FiRefreshCw } from 'react-icons/fi';
import UserForm from '@/app/components/organisms/UserForm';
import UserCard from '@/app/components/organisms/UserCard';
import EmptyUserCard from '@/app/components/organisms/EmptyUserCard';
import Button from '@/app/components/atoms/Button';
import Input from '@/app/components/atoms/Input';
import Spinner from '@/app/components/atoms/Spinner';
import AnimatedLayout, { AnimatedCard } from '@/app/components/templates/AnimatedLayout';
import { useUsers } from '@/app/components/hooks/useUsers';
import { User } from '@/app/lib/types';
import IconButton from '../../atoms/IconButton';

interface UsersClientProps {
  initialUsers: User[];
}

export default function UsersClient({ initialUsers }: UsersClientProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const {
    users,
    isLoading,
    editingUser,
    handleDelete,
    handleEdit,
    handleCancel,
    handleFormSubmit,
    handleReset,
    setInitialUsers
  } = useUsers();

  useEffect(() => {
    setInitialUsers(initialUsers);
  }, [initialUsers, setInitialUsers]);
  
  // Filtrar usuarios según el término de búsqueda
  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return users;
    
    const searchTermLower = searchTerm.toLowerCase();
    return users.filter(user => 
      user.name.toLowerCase().includes(searchTermLower) || 
      user.username.toLowerCase().includes(searchTermLower)
    );
  }, [users, searchTerm]);

  return (
    <AnimatedLayout>
      <div className="container mx-auto px-10 py-8">
        <div className="mb-4 sm:mb-8 flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
          <div className='text-center sm:text-left'>
            <h1 className="text-3xl font-bold">Usuarios</h1>
            <p className="text-xs text-gray-600">Gestiona los usuarios de tu aplicación</p>
          </div>
          
                
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="h-4 w-4 text-gray-400" />
              </div>
              <Input
                type="text"
                placeholder="Buscar por nombre o username"
                className="pl-9 h-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2 w-full sm:w-auto">

              
              
              <Button
                onClick={() => setIsFormOpen(true)}
                className="flex-1 sm:flex-none gap-2"
              >
                <FiUserPlus size={16} />
                <span className="hidden sm:inline">Crear Usuario</span>
              </Button>

              <IconButton tooltip='Restaurar datos' tooltipPosition='bottom' icon={<FiRefreshCw size={14} />} variant="primary" className="h-full px-4" onClick={handleReset} />
              
            </div>
          </div>
        </div>

        <UserForm 
          user={editingUser || undefined} 
          isOpen={isFormOpen}
          onSubmit={(data) => {
            handleFormSubmit(data);
            setIsFormOpen(false);
          }} 
          onClose={() => {
            handleCancel();
            setIsFormOpen(false);
          }} 
        />

        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center py-8"
            >
              <Spinner size="lg" className="mx-auto" />
            </motion.div>
          ) : filteredUsers.length > 0 ? (
            <motion.div 
              key="user-grid"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              layout
            >
              <AnimatePresence mode="popLayout">
                {filteredUsers.map((user) => (
                  <AnimatedCard 
                    key={user.id} 
                    id={user.id}
                    className="h-full"
                  >
                    <div className="h-full">
                      <UserCard
                        user={user}
                        onEdit={(user) => {
                          handleEdit(user);
                          setIsFormOpen(true);
                        }}
                        onDelete={handleDelete}
                      />
                    </div>
                  </AnimatedCard>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div 
              key="no-users"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="flex justify-center py-8"
            >
              <div className="w-full max-w-md">
                {searchTerm ? (
                  <div className="text-center p-8 bg-white rounded-lg shadow-sm">
                    <p className="text-gray-600 mb-2">No se encontraron usuarios que coincidan con la búsqueda</p>
                    <p className="text-sm text-gray-400">Prueba con otro término de búsqueda</p>
                  </div>
                ) : (
                  <EmptyUserCard onCreateUser={() => setIsFormOpen(true)} />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AnimatedLayout>
  );
}
