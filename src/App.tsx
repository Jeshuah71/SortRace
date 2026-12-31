import { useState } from 'react'
import { ArrayVisualizer } from './components/ArrayVisualizer'
import { generateArray } from './utils/generateArray'
import './App.css'

function App() {

  // Store our random numbers
  const [array, setArray] = useState(() => generateArray(30))

  // Generate a new set of numbers
  function handleGenerate() {
    setArray(generateArray(30))
  }

  return (
    <main>

      <h1>SortRace</h1>

      <p>Four algorithms. One dataset. Who wins?</p>

      <button onClick={handleGenerate}>
        Generate Array
      </button>

      <ArrayVisualizer
        title="Bubble Sort"
        array={array}
      />

    </main>
  )
}

export default App
