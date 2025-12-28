import { useState } from 'react'

function App() {
  const [color, setColor] = useState("olive")
  return (
    <>
      <div style={{backgroundColor: color}} className='text-white w-full h-screen flex items-center justify-center gap-5'>
       {/* Onclick expects us to pass a function */}
        <button onClick={() => setColor("red")} className='p-2 bg-red-600 text-xl rounded-3xl'>Red</button>
        <button onClick={() => setColor("blue")} className='p-2 bg-blue-600 text-xl rounded-3xl'>Blue</button>
        <button onClick={() => setColor("green")} className='p-2 bg-green-600 text-xl rounded-3xl'>Green</button>
      </div>
    </>
  )
}

export default App
