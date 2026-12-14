import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from '@/App.jsx';
import { AuthProvider } from '@/context/AuthContext.jsx';
import { NPM } from '@/config.js';
import './index.css';

// NPM ikut tampil pada tab browser di setiap screenshot
document.title = `Task Manager | NPM ${NPM}`;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
