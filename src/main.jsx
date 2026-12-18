import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'fungamecoolschool/src/index.css'
import App from 'fungamecoolschool/src/App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
