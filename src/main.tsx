import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/archivo'
import '@fontsource-variable/inter-tight'
import './index.css'
import App from './App.tsx'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Pages are prerendered at build time: hydrate the static HTML when it is there.
// The 404 page is a shared static file for every unknown address, so it is rendered fresh.
if (container.firstElementChild && container.dataset.page !== '404') hydrateRoot(container, app)
else createRoot(container).render(app)
