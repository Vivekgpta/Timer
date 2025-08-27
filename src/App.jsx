import { useState } from 'react'
import Timer from './components/Timer'
import './App.css'
import First from './components/First'
import Video from './components/Video'
import TimerWithRef from './components/TimerWithRef'

function App() {
  const [toggle, setToggle] = useState(false)

  return (
    <>
     {toggle && <TimerWithRef />}
      <button onClick={() => setToggle(!toggle)}>
        {toggle ? "Hide Timer" : "Show Timer"}
      </button>

      {/* Conditional Rendering */}

      {/* <First/> */}

      {/* <Video/> */}

      {/* <TimerWithRef/> */}
     
    </>
  )
}

export default App
