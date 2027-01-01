import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { FeedbackProvider } from './components/Feedback'
import { ProgressProvider } from './state'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProgressProvider>
      <FeedbackProvider>
        <HashRouter>
          <App />
        </HashRouter>
      </FeedbackProvider>
    </ProgressProvider>
  </StrictMode>,
)
