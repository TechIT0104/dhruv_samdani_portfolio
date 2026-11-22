import React from 'react'
import ReactDOM from 'react-dom/client'
// Self-hosted fonts (latin subset only): no third-party request, no flash of fallback.
import '@fontsource/anton/latin-400.css'
import '@fontsource/bangers/latin-400.css'
import '@fontsource/special-elite/latin-400.css'
import '@fontsource/outfit/latin-400.css'
import '@fontsource/outfit/latin-500.css'
import '@fontsource/outfit/latin-600.css'
import '@fontsource/outfit/latin-700.css'
import '@fontsource/outfit/latin-800.css'
// Old-print faces for the realistic wanted posters.
import '@fontsource/rozha-one/latin-400.css'
import '@fontsource/old-standard-tt/latin-400.css'
import '@fontsource/old-standard-tt/latin-700.css'
import '@fontsource/im-fell-english-sc/latin-400.css'
import '@fontsource/im-fell-english/latin-400.css'
import '@fontsource/im-fell-english/latin-400-italic.css'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
