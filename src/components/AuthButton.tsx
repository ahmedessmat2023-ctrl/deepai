
import React from 'react';
import { motion } from 'framer-motion';
import {LogIn, LogOut, User, Crown} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const AuthButton = () => {
  const { user, isAuthenticated, userRole, signIn, signOut } = useAuth();

  if (isAuthenticated && user) {
    return (
      <div className="flex items-center gap-3">
        {/* User Info */}
        <div className="hidden sm:flex items-center gap-3 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-xl">
          <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
            {userRole === 'ADMIN' ? (
              <Crown className="w-4 h-4 text-white" />
            ) : (
              <User className="w-4 h-4 text-white" />
            )}
          </div>
          <div className="text-left">
            <p className="text-white text-sm font-medium">{user.userName}</p>
            <p className="text-slate-400 text-xs">
              {userRole === 'ADMIN' ? 'Administrator' : 'Creator'}
            </p>
          </div>
        </div>

        {/* Sign Out Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={signOut}
          className="flex items-center gap-2 px-4 py-2 bg-red-500/20 border border-red-400/30 text-red-400 rounded-xl hover:bg-red-500/30 hover:text-red-300 transition-all duration-300"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Sign Out</span>
        </motion.button>
      </div>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={signIn}
      className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
    >
      <LogIn className="w-4 h-4" />
      Sign In
    </motion.button>
  );
};

export default AuthButton;
