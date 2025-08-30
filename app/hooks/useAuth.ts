import { useState, useEffect, useCallback } from 'react';
import { LoginCredentials, SignupCredentials, AuthState } from '../types';
import AuthService from '../services/authService';
import { useToast } from '../contexts/ToastContext';
import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '../lib/constants';

export const useAuth = () => {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    isLoading: false,
    error: null
  });

  const { showToast } = useToast();
  const authService = AuthService.getInstance();

  // Initialize auth state on mount
  useEffect(() => {
    const initializeAuth = () => {
      const user = authService.getCurrentUser();
      setState(prev => ({
        ...prev,
        isAuthenticated: !!user,
        user
      }));
    };

    initializeAuth();
  }, [authService]);

  const login = useCallback(async (credentials: LoginCredentials) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const result = await authService.login(credentials);
      
      if (result.success && result.user) {
        setState({
          isAuthenticated: true,
          user: result.user,
          isLoading: false,
          error: null
        });
        showToast(SUCCESS_MESSAGES.LOGIN_SUCCESS, 'success');
        return { success: true };
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        }));
        showToast(result.error || ERROR_MESSAGES.GENERIC_ERROR, 'error');
        return { success: false, error: result.error };
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ERROR_MESSAGES.GENERIC_ERROR;
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage
      }));
      return { success: false, error: errorMessage };
    }
  }, [showToast, authService]);

  const signup = useCallback(async (credentials: SignupCredentials) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const result = await authService.signup(credentials);
      
      if (result.success && result.user) {
        setState({
          isAuthenticated: true,
          user: result.user,
          isLoading: false,
          error: null
        });
        showToast('Account created successfully!', 'success');
        return { success: true };
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        }));
        showToast(result.error || ERROR_MESSAGES.GENERIC_ERROR, 'error');
        return { success: false, error: result.error };
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ERROR_MESSAGES.GENERIC_ERROR;
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage
      }));
      return { success: false, error: errorMessage };
    }
  }, [showToast, authService]);

  const logout = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true }));

    try {
      const result = await authService.logout();
      
      if (result.success) {
        setState({
          isAuthenticated: false,
          user: null,
          isLoading: false,
          error: null
        });
        showToast(SUCCESS_MESSAGES.LOGOUT_SUCCESS, 'success');
        return { success: true };
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        }));
        return { success: false, error: result.error };
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ERROR_MESSAGES.GENERIC_ERROR;
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage
      }));
      return { success: false, error: errorMessage };
    }
  }, [showToast, authService]);

  const refreshUser = useCallback(async () => {
    if (!state.user) return { success: false, error: 'No user to refresh' };

    setState(prev => ({ ...prev, isLoading: true }));

    try {
      const result = await authService.refreshUser();
      
      if (result.success && result.user) {
        setState(prev => ({
          ...prev,
          user: result.user || null,
          isLoading: false
        }));
        return { success: true };
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        }));
        return { success: false, error: result.error };
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ERROR_MESSAGES.GENERIC_ERROR;
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage
      }));
      return { success: false, error: errorMessage };
    }
  }, [state.user, authService]);

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    login,
    signup,
    logout,
    refreshUser,
    clearError
  };
};
