import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { ContentProvider } from './data/ContentContext.jsx'
import './dashboard.css'
import './styles.css'
import './fonts.css'
import './premium.css'
import './mobile.css'

// Old links used #/path; send them to the clean URL.
if (window.location.hash.startsWith('#/')) window.history.replaceState(null, '', window.location.hash.slice(1))

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ContentProvider><App /></ContentProvider>
  </React.StrictMode>
)
