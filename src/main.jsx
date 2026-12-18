import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'fungamecoolschool/index.css'
import App from 'fungamecoolschool/App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
