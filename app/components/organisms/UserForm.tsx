'use client';

import { FC, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Button from '@/app/components/atoms/Button';
import Input from '@/app/components/atoms/Input';
import Modal from '@/app/components/organisms/Modal';
import { User, NewUser } from '@/app/lib/types';
import { FiUser } from 'react-icons/fi';

interface UserFormProps {
  user?: User;
  isOpen: boolean;
  onSubmit: (data: NewUser) => void;
  onClose: () => void;
}


const UserForm: FC<UserFormProps> = ({ user, isOpen, onSubmit, onClose }) => {
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<NewUser>({
    defaultValues: {
      name: user?.name || '',
      username: user?.username || '',
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name,
        username: user.username,
      });
    }
  }, [user, reset]);

  useEffect(() => {
    if (!isOpen) {
      reset({ name: '', username: '' });
    }
  }, [isOpen, reset]);


  const handleFormSubmit = (data: NewUser) => {
  onSubmit(data);
  reset({ name: '', username: '' });
};

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      className="max-w-md"
      title={<div className="flex items-center">
        <FiUser size={20} className="mr-2 -mt-1 text-gray-700" />
        <span>{user ? 'Editar Usuario' : 'Nuevo Usuario'}</span>
      </div>}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5">
        
        <Input
          id="name"
          label="Nombre Completo"
          placeholder="José Pio"
          className=""
          error={errors.name?.message}
          {...register('name', {
            required: 'El nombre es requerido',
            minLength: {
              value: 3,
              message: 'El nombre debe tener al menos 3 caracteres',
            },
          })}
        />

        <Input
          id="username"
          label="Username"
          placeholder="Bret"
          className=""
          error={errors.username?.message}
          {...register('username', {
            required: 'El nombre de usuario es requerido',
            pattern: {
              value: /^[a-zA-Z0-9_@]+$/,
              message: 'El nombre de usuario solo puede contener letras, números, @ y guiones bajos',
            },
          })}
        />
        

        <div className="pt-5 flex justify-end space-x-3">
          <Button 
            type="button"
            variant="outline"
            onClick={() => {
              reset({ name: '', username: '' });
              onClose();
            }}
            className="py-2.5 px-5"
          >
            Cancelar
          </Button>

          <Button 
            type="submit"
            className="py-2.5 px-5 rounded-lg text-white font-medium bg-gray-800 hover:bg-gray-900"
          >
            {user ? 'Actualizar Usuario' : 'Crear Usuario'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default UserForm;
