import { Bell, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function Header() {
  const { user } = useAuth();

  return (
    <header className="h-20 bg-white border-b border-gray-100 px-8 flex items-center justify-end gap-6 sticky top-0 z-40">
      <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-50">
        <Bell size={20} />
        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
      </button>

      <div className="flex items-center gap-4 pl-6 border-l border-gray-100">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-gray-900 leading-none">{user?.name || 'Usuário'}</p>
          <p className="text-xs text-gray-500 mt-1">{user?.email || 'email@exemplo.com'}</p>
        </div>
        
        <div className="w-10 h-10 bg-[#14121E] rounded-full flex items-center justify-center text-white font-medium shadow-sm overflow-hidden">
          {/* Placeholder para foto de perfil ou inicial */}
          {user?.name ? (
             <span className="text-sm">{user.name.charAt(0).toUpperCase()}</span>
          ) : (
             <User size={20} />
          )}
        </div>
      </div>
    </header>
  );
}
