import { useEffect } from 'react';
import { useAuthStore } from '../../store';
import { onAuthChange } from '../../services/authService';

/**
 * FirebaseProvider component to initialize Firebase and manage auth state
 * Wrap your entire app with this component
 */
export const FirebaseProvider = ({ children }: { children: React.ReactNode }) => {
  const setUser = useAuthStore((state) => state.setUser);

  useEffect(() => {
    // Listen to Firebase auth changes
    const unsubscribe = onAuthChange((user) => {
      if (user) {
        setUser(user);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [setUser]);

  return <>{children}</>;
};

export default FirebaseProvider;
