import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { User, AuthState } from '../types';
import AuthService from '../services/authService';

interface AuthStore extends AuthState {
  // Actions
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (username: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<{ success: boolean; error?: string }>;
  refreshUser: () => Promise<{ success: boolean; error?: string }>;
  clearError: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        isAuthenticated: false,
        user: null,
        isLoading: false,
        error: null,

        // Actions
        login: async (email: string, password: string) => {
          set({ isLoading: true, error: null });
          
          try {
            const authService = AuthService.getInstance();
            const result = await authService.login({ email, password });
            
            if (result.success && result.user) {
              set({
                isAuthenticated: true,
                user: result.user,
                isLoading: false,
                error: null
              });
              return { success: true };
            } else {
              set({
                isLoading: false,
                error: result.error || 'Login failed'
              });
              return { success: false, error: result.error };
            }
          } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
            set({
              isLoading: false,
              error: errorMessage
            });
            return { success: false, error: errorMessage };
          }
        },

        signup: async (username: string, email: string, password: string) => {
          set({ isLoading: true, error: null });
          
          try {
            const authService = AuthService.getInstance();
            const result = await authService.signup({ username, email, password });
            
            if (result.success && result.user) {
              set({
                isAuthenticated: true,
                user: result.user,
                isLoading: false,
                error: null
              });
              return { success: true };
            } else {
              set({
                isLoading: false,
                error: result.error || 'Signup failed'
              });
              return { success: false, error: result.error };
            }
          } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
            set({
              isLoading: false,
              error: errorMessage
            });
            return { success: false, error: errorMessage };
          }
        },

        logout: async () => {
          set({ isLoading: true });
          
          try {
            const authService = AuthService.getInstance();
            const result = await authService.logout();
            
            if (result.success) {
              set({
                isAuthenticated: false,
                user: null,
                isLoading: false,
                error: null
              });
              return { success: true };
            } else {
              set({
                isLoading: false,
                error: result.error || 'Logout failed'
              });
              return { success: false, error: result.error };
            }
          } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
            set({
              isLoading: false,
              error: errorMessage
            });
            return { success: false, error: errorMessage };
          }
        },

        refreshUser: async () => {
          const { user } = get();
          if (!user) return { success: false, error: 'No user to refresh' };

          set({ isLoading: true });
          
          try {
            const authService = AuthService.getInstance();
            const result = await authService.refreshUser();
            
            if (result.success && result.user) {
              set({
                user: result.user,
                isLoading: false
              });
              return { success: true };
            } else {
              set({
                isLoading: false,
                error: result.error || 'Refresh failed'
              });
              return { success: false, error: result.error };
            }
          } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
            set({
              isLoading: false,
              error: errorMessage
            });
            return { success: false, error: errorMessage };
          }
        },

        clearError: () => {
          set({ error: null });
        },

        setUser: (user: User) => {
          set({ user, isAuthenticated: true });
        }
      }),
      {
        name: 'auth-storage',
        partialize: (state) => ({ 
          user: state.user, 
          isAuthenticated: state.isAuthenticated 
        })
      }
    ),
    {
      name: 'auth-store'
    }
  )
);
