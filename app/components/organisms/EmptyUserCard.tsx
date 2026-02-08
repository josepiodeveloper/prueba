'use client';

import { FC } from 'react';
import { FiUserPlus } from 'react-icons/fi';
import IconButton from '@/app/components/atoms/IconButton';

interface EmptyUserCardProps {
  onCreateUser: () => void;
}

const EmptyUserCard: FC<EmptyUserCardProps> = ({ onCreateUser }) => {
  return (
    <div className="bg-white border border-gray-50 rounded-3xl py-6 px-4 shadow-sm hover:shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-1 w-full h-full flex flex-col">
      <div className="flex grow">
        <div className="w-full">
          <div className="flex items-center gap-2">
            <div className="relative w-18 h-18 rounded-full overflow-hidden shrink-0 bg-gray-100 flex items-center justify-center">
              <FiUserPlus size={24} className="text-gray-400" />
            </div>
            
            <div className="flex flex-col py-3 grow">
              <h2 className="text-sm font-semibold text-gray-900">No hay usuarios disponibles</h2>
              <p className="text-gray-500 font-medium text-xs">Crea tu primer usuario ahora</p>
            </div>
            
            <div className="flex items-center">
              <div className="flex space-x-2">
                <IconButton 
                  icon={<FiUserPlus size={14} />}
                  onClick={onCreateUser}
                  tooltip="Crear nuevo usuario"
                  variant="default"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyUserCard;
