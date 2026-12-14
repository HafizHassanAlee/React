
import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Rumiware</h1>

      <img src={heroImg} alt="Rumiware hero" />
    </>
  )
}

export default App
