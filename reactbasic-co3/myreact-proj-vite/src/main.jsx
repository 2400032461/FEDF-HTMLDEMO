import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MaterialUIDemo from './MaterialUIDemo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MaterialUIDemo/>
  </StrictMode>,
)
