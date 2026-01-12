import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Envelope from './components/envelope/Envelope.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div style={{flex: 1}}  >
    <Envelope >
      <App />
    </Envelope>
    </div>
  </StrictMode>,
)
