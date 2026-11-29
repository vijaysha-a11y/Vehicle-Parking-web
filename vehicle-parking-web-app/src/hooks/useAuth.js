import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';

/**
 * Custom hook for authentication
 * Provides easy access to auth state and functions
 */
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};

// Additional auth-related hooks
export const useAuthUser = () => {
  const { user } = useAuth();
  return user;
};

export const useAuthStatus = () => {
  const { isAuthenticated, loading } = useAuth();
  return { isAuthenticated, loading };
};

export const useAuthActions = () => {
  const { login, logout, clearError } = useAuth();
  return { login, logout, clearError };
};

export const useAuthError = () => {
  const { error, clearError } = useAuth();
  return { error, clearError };
};