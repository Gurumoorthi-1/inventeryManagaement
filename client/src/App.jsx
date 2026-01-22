import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CylinderProvider } from './context/CylinderContext';
import { Toaster } from 'react-hot-toast';
import AppRoutes from './components/AppRoutes';

function App() {
  return (
    <AuthProvider>
      <CylinderProvider>
        <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
        <Router>
          <AppRoutes />
        </Router>
      </CylinderProvider>
    </AuthProvider>
  );
}

export default App;
