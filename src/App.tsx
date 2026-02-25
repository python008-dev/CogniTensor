import { useEffect } from 'react';
import { useThemeStore } from './store';
import { AppRouter } from './routes';
import FirebaseProvider from './components/firebase/FirebaseProvider';
import './index.css';

function App() {
  const { isDark } = useThemeStore();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <FirebaseProvider>
      <AppRouter />
    </FirebaseProvider>
  );
}

export default App;
