import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

/**
 * Application State Management with Zustand
 * 
 * LEARNING NOTE: Zustand is a lightweight state management solution
 * that's simpler than Redux but powerful enough for most applications.
 * It uses hooks and doesn't require providers or context.
 */

// Define the shape of our store
interface AppState {
  // User state
  user: any | null;
  isAuthenticated: boolean;
  
  // UI state
  isLoading: boolean;
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  
  // Actions
  setUser: (user: any) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
  reset: () => void;
}

// PATTERN: Using middleware for devtools and persistence
export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        // Initial state
        user: null,
        isAuthenticated: false,
        isLoading: false,
        theme: 'light',
        sidebarOpen: true,
        
        // Actions
        setUser: (user) => set({ 
          user, 
          isAuthenticated: !!user 
        }),
        
        logout: () => set({ 
          user: null, 
          isAuthenticated: false 
        }),
        
        setLoading: (loading) => set({ 
          isLoading: loading 
        }),
        
        toggleTheme: () => set((state) => ({ 
          theme: state.theme === 'light' ? 'dark' : 'light' 
        })),
        
        toggleSidebar: () => set((state) => ({ 
          sidebarOpen: !state.sidebarOpen 
        })),
        
        reset: () => set({ 
          user: null,
          isAuthenticated: false,
          isLoading: false,
          theme: 'light',
          sidebarOpen: true,
        }),
      }),
      {
        name: 'app-storage', // Name for localStorage key
        // TODO(TRAINING): Add partialize to only persist certain fields
      }
    ),
    {
      name: 'AppStore', // Name for Redux DevTools
    }
  )
);