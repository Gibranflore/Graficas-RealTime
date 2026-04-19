import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ChartApp from './ChartApp.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ChartApp />
  </StrictMode>,
)
