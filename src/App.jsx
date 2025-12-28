import { useEffect, useState } from "react";
import { Tarjeta } from "./components/Card";
// import personajes from "./data/personajes.json"




export function Aplicacion() {

  function handleClick() {
    setPagina(pagina+1)
  }

  const [pagina, setPagina] = useState(1)
  const [personajes, setPersonajes] = useState([])

  useEffect(()=>{
      const url = `https://dragonball-api.com/api/characters?page=${pagina}&limit=10`
      fetch(url).then(
        peticion => peticion.json()
      ).then(
        datos => {
          setPersonajes(datos.items)
        }
      )
  }, [pagina])
  return <>

    {
      personajes.map(
        function (caracter, indice) {
          return <Tarjeta   key={indice} titulo={caracter.name} imagen={caracter.image}/>
        }
      )
    }
    { <button onClick={handleClick}>{pagina}</button> }
  </>
}
