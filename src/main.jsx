import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ClassesProvider } from './context/ClassesContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClassesProvider>
      <App />
    </ClassesProvider>
  </StrictMode>,
)