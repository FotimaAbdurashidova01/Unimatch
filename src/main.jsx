import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { UserProvider } from './UserContext'
import { AdminProvider } from './AdminContext'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>
      <AdminProvider>
        <App />
      </AdminProvider>
    </UserProvider>
  </StrictMode>,
)