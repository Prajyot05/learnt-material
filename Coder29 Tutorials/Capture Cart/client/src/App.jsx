import { useState } from 'react'
import {BrowserRouter as Router} from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import GsapTransition from './components/GsapTransition'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Navbar />
          <GsapTransition />
        <Footer />
      </Router>
    </>
  )
}

export default App
