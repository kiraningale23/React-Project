import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const [counter, setCounter] = useState(15)

 //let counter = 15

 const addValue = () =>{

  //counter = counter * 2
  setCounter(counter*15)
  //console.log("value added",counter)
 }

 const remoValue = () =>{
  setCounter(counter - 15)
 }
  return (
    <>
      <h1>The Kiran Ingale</h1>
      <h2>Counter Value: {counter}</h2>

      <button onClick={addValue}>Add value{counter}</button>
      <br></br>
      <button onClick={remoValue}>Remove value{counter}</button>
    </>
  )
}

export default App
