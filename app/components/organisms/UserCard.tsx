'use client';

import { FC } from 'react';
import { User } from '@/app/lib/types';
import { FiEdit, FiTrash2 } from 'react-icons/fi';
import IconButton from '@/app/components/atoms/IconButton';
import { getInitials, getAvatarStyles } from '@/app/lib/utils/avatar';

interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

const UserCard: FC<UserCardProps> = ({ user, onEdit, onDelete }) => {
  return (
    <div className="bg-white border border-gray-50 rounded-3xl py-6 px-4 shadow-sm hover:shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-1 w-full h-full flex flex-col">
      <div className="flex grow">
        <div className="w-full">
          <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2">
            <div className="relative w-18 h-18 rounded-full overflow-hidden shrink-0">
              <div 
                className="w-full h-full flex items-center justify-center text-white text-lg font-semibold"
                style={getAvatarStyles(user.name)}
              >
                {getInitials(user.name)}
              </div>
            </div>
            
            <div className="flex flex-col py-3 grow text-center sm:text-left">
              <h2 className="text-sm font-semibold text-gray-900">{user.name}</h2>
              <p className="text-gray-500 font-medium text-xs">@{user.username}</p>
            </div>
            
            <div className="flex items-center mt-2 sm:mt-0">
              <div className="flex flex-row space-x-2">
                <IconButton 
                  icon={<FiEdit size={14} />}
                  onClick={() => onEdit(user)}
                  tooltip="Editar usuario"
                  variant="default"
                />
                <IconButton 
                  icon={<FiTrash2 size={14} />}
                  onClick={() => onDelete(user.id)}
                  tooltip="Eliminar usuario"
                  variant="danger"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
