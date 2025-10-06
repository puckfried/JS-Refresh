import './style.css'
import  Header  from './Header'
import { useState } from 'react'


function App() {
  
  const title = "Meine React Komponente"
  const [counter, setCounter] = useState(0)

  // Für Arbeit mit States, nie den Wert direkt erhöhen (counter++) sondern den neuen Wert an die set-Funktion übergeben
  function handleClick(){
    let wert = counter
    wert++
    setCounter(wert)

  }
  
  return (
    <>
      <Header title={title} counter={counter} />
      
      
      {/* Klick Ereignis definieren, Funktion übergeben */}
      <button onClick={handleClick}>Erhöhe den Counter</button>
    </>
  )
}


export default App
