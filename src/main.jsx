import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

createRoot(document.querySelector('#aplicacion')).render(
<>
  <Tarjeta/>
  <Tarjeta/>
  <Tarjeta/>
</>
  ,
)

function Tarjeta() {
  return <article className='tarjeta'>
    <h1>Hola</h1>
    <img src="https://images.unsplash.com/photo-1663970206579-c157cba7edda?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE1fHx8ZW58MHx8fHx8" alt="Imagen" />
  </article>
}