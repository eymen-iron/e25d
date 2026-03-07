import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { e25d } from 'e25d'
import './index.css'
import App from './App.tsx'

e25d.storage(e25d.localStorage())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
