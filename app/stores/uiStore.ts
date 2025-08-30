import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface UIState {
  // Theme
  theme: 'light' | 'dark';
  
  // Sidebar
  sidebarOpen: boolean;
  
  // Modal states
  modals: {
    [key: string]: boolean;
  };
  
  // Toast settings
  toastSettings: {
    position: 'top' | 'bottom' | 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
    duration: number;
    maxToasts: number;
  };
  
  // Loading states
  loadingStates: {
    [key: string]: boolean;
  };
  
  // Error states
  errors: {
    [key: string]: string | null;
  };
}

interface UIActions {
  // Theme actions
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  
  // Sidebar actions
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  
  // Modal actions
  openModal: (modalId: string) => void;
  closeModal: (modalId: string) => void;
  closeAllModals: () => void;
  
  // Toast settings actions
  updateToastSettings: (settings: Partial<UIState['toastSettings']>) => void;
  
  // Loading state actions
  setLoading: (key: string, loading: boolean) => void;
  setMultipleLoading: (states: Record<string, boolean>) => void;
  
  // Error state actions
  setError: (key: string, error: string | null) => void;
  clearError: (key: string) => void;
  clearAllErrors: () => void;
  
  // Reset actions
  resetUI: () => void;
}

interface UIStore extends UIState, UIActions {}

const initialState: UIState = {
  theme: 'light',
  sidebarOpen: false,
  modals: {},
  toastSettings: {
    position: 'top',
    duration: 3000,
    maxToasts: 5
  },
  loadingStates: {},
  errors: {}
};

export const useUIStore = create<UIStore>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        // Theme actions
        setTheme: (theme: 'light' | 'dark') => {
          set({ theme });
          // Apply theme to document
          document.documentElement.className = theme;
        },

        toggleTheme: () => {
          const { theme } = get();
          const newTheme = theme === 'light' ? 'dark' : 'light';
          get().setTheme(newTheme);
        },

        // Sidebar actions
        setSidebarOpen: (open: boolean) => {
          set({ sidebarOpen: open });
        },

        toggleSidebar: () => {
          const { sidebarOpen } = get();
          set({ sidebarOpen: !sidebarOpen });
        },

        // Modal actions
        openModal: (modalId: string) => {
          set(state => ({
            modals: { ...state.modals, [modalId]: true }
          }));
        },

        closeModal: (modalId: string) => {
          set(state => ({
            modals: { ...state.modals, [modalId]: false }
          }));
        },

        closeAllModals: () => {
          set({ modals: {} });
        },

        // Toast settings actions
        updateToastSettings: (settings: Partial<UIState['toastSettings']>) => {
          set(state => ({
            toastSettings: { ...state.toastSettings, ...settings }
          }));
        },

        // Loading state actions
        setLoading: (key: string, loading: boolean) => {
          set(state => ({
            loadingStates: { ...state.loadingStates, [key]: loading }
          }));
        },

        setMultipleLoading: (states: Record<string, boolean>) => {
          set(state => ({
            loadingStates: { ...state.loadingStates, ...states }
          }));
        },

        // Error state actions
        setError: (key: string, error: string | null) => {
          set(state => ({
            errors: { ...state.errors, [key]: error }
          }));
        },

        clearError: (key: string) => {
          set(state => ({
            errors: { ...state.errors, [key]: null }
          }));
        },

        clearAllErrors: () => {
          set({ errors: {} });
        },

        // Reset actions
        resetUI: () => {
          set(initialState);
        }
      }),
      {
        name: 'ui-storage',
        partialize: (state) => ({ 
          theme: state.theme,
          toastSettings: state.toastSettings
        })
      }
    ),
    {
      name: 'ui-store'
    }
  )
);
