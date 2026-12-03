{/*
  Authors: Aurelia and Emily
  Aurelia: added authprovider, time zone fix
  Emily: rest of file
*/}
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './hooks/AuthContext.tsx'
import "./utils/fixDates"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
