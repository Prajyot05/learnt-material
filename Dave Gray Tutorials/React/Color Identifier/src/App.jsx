import { useState } from 'react'
import Color from './Color'
import Input from './Input'

function App() {
  const [inputValue, setInputValue] = useState('')

  return (
    <>
    <Color color={inputValue}/>
    <Input
      color={inputValue}
      setColor={setInputValue}
    />
    </>
  )
}

export default App
