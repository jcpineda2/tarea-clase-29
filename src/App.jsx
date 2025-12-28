import { Tarjeta } from "./components/Card";
import personajes from "./data/personajes.json"

const url = "https://dragonball-api.com/api/characters?page=2&limit=10"
const peticion = await fetch(url)
const datos = await peticion.json( )


export function Aplicacion() {
  return <>

    {
      datos.items.map(
        function (caracter) {
          return <Tarjeta titulo={caracter.name} imagen={caracter.image}/>
        }
      )
    }
    
  </>
  
}
