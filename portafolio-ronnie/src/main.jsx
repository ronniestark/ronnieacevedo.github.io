import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { LanguageProvider } from './i18n/LanguageContext'
import { ThemeProvider } from './theme/ThemeContext'
import { FontProvider } from './theme/FontContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <FontProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </FontProvider>
    </ThemeProvider>
  </StrictMode>,
)
