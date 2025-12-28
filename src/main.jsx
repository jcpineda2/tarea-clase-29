import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Aplicacion } from './App'
import './index.css'

createRoot(document.querySelector('#aplicacion')).render(
<>
  <Aplicacion/>
</>
  ,
)

