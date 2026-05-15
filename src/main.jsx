import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // 1. The Router Provider
import './index.css'
import App from './App.jsx'

/**
 * RENDER ENGINE
 * Purpose: This is the bridge between React and the DOM (Document Object Model).
 * It finds the <div id="root"> in your index.html and injects the app there.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BROWSER ROUTER
        This component enables client-side routing across the entire app.
        It listens to the browser URL and provides that context to the <Routes> 
        inside App.jsx.
    */}
    <BrowserRouter> 
      <App />
    </BrowserRouter>
  </StrictMode>,
)