import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

if (import.meta.env.PROD) {
  registerSW({
    immediate: true,
    onRegisterError: () => {
      // Ignore SW registration failures in restricted/sandboxed contexts
    },
  });
}

createRoot(document.getElementById('root')!).render(<App />);
