import { createRoot } from 'react-dom/client'
import { Toaster } from 'sonner'
import App from './app/App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <>
    <App />
    <Toaster richColors closeButton position="top-center" />
  </>,
)