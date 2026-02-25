import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole, Notification } from '../types';
import { mockAdmin, mockEmployees, mockManagers, mockCurrentUser } from '../data/mockData';
import * as authService from '../services/authService';
import { logoutUser } from '../services/authService';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  setUser: (user: User) => void;
  logout: () => Promise<void>;
  switchRole: (role: UserRole) => void;
  loginWithFirebase: (email: string, password: string) => Promise<void>;
  registerWithFirebase: (email: string, password: string, name: string, role: UserRole, department: string) => Promise<void>;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: mockCurrentUser,
      isAuthenticated: true,
      isLoading: false,
      error: null,
      setUser: (user) => set({ user, isAuthenticated: true, error: null }),
      logout: async () => {
        try {
          set({ isLoading: true });
          await logoutUser();
          set({ user: null, isAuthenticated: false, isLoading: false, error: null });
        } catch (error: any) {
          set({ error: error.message, isLoading: false });
        }
      },
      switchRole: (role) => {
        let newUser = mockCurrentUser;
        if (role === 'admin') {
          newUser = mockAdmin;
        } else if (role === 'manager') {
          newUser = mockManagers[0];
        } else if (role === 'employee') {
          newUser = mockEmployees[0];
        }
        set({ user: newUser, isAuthenticated: true });
      },
      loginWithFirebase: async (email: string, password: string) => {
        try {
          set({ isLoading: true, error: null });
          const user = await authService.loginUser(email, password);
          set({ user, isAuthenticated: true, isLoading: false });
        } catch (error: any) {
          set({ error: error.message, isLoading: false });
          throw error;
        }
      },
      registerWithFirebase: async (email: string, password: string, name: string, role: UserRole, department: string) => {
        try {
          set({ isLoading: true, error: null });
          const user = await authService.registerUser(email, password, name, role, department);
          set({ user, isAuthenticated: true, isLoading: false });
        } catch (error: any) {
          set({ error: error.message, isLoading: false });
          throw error;
        }
      },
      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-store',
    }
  )
);

interface ThemeStore {
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (isDark: boolean) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      isDark: false,
      toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
      setTheme: (isDark) => set({ isDark }),
    }),
    {
      name: 'theme-store',
    }
  )
);

interface NotificationStore {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Notification) => void;
  removeNotification: (id: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

export const useNotificationStore = create<NotificationStore>()(
  persist(
    (set) => ({
      notifications: [],
      unreadCount: 0,
      addNotification: (notification) =>
        set((state) => ({
          notifications: [notification, ...state.notifications],
          unreadCount: state.unreadCount + 1,
        })),
      removeNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        })),
      markAsRead: (id) =>
        set((state) => {
          const notification = state.notifications.find((n) => n.id === id);
          if (notification && !notification.read) {
            return {
              notifications: state.notifications.map((n) =>
                n.id === id ? { ...n, read: true } : n
              ),
              unreadCount: Math.max(0, state.unreadCount - 1),
            };
          }
          return state;
        }),
      markAllAsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
          unreadCount: 0,
        })),
      clearAll: () => set({ notifications: [], unreadCount: 0 }),
    }),
    {
      name: 'notification-store',
    }
  )
);

interface SidebarStore {
  isOpen: boolean;
  toggle: () => void;
  setOpen: (isOpen: boolean) => void;
}

export const useSidebarStore = create<SidebarStore>((set) => ({
  isOpen: true,
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
  setOpen: (isOpen) => set({ isOpen }),
}));

interface SearchStore {
  query: string;
  setQuery: (query: string) => void;
  clear: () => void;
}

export const useSearchStore = create<SearchStore>((set) => ({
  query: '',
  setQuery: (query) => set({ query }),
  clear: () => set({ query: '' }),
}));
