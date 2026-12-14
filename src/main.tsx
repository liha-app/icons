import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@liha-ui/react/styles.css'
import './site.css'
import { IconCatalog } from './IconCatalog'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IconCatalog />
  </StrictMode>
)
