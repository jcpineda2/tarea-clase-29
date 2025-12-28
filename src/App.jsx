import { Tarjeta } from "./components/Card";
import personajes from "./data/personajes.json"



export function Aplicacion() {
  return <>

    {
      personajes.map(
        function (caracter) {
          return <Tarjeta titulo={caracter.name} imagen={caracter.image}/>
        }
      )
    }
    
  </>
  
}
