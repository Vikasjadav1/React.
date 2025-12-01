import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const App = () => {

  const [num, setnum] = useState(0)

  useEffect(function(){
     console.log('hi')
  },[])
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={()=>{
          setnum(num+1)
      }}>click</button>
    </div>
  )
}

export default App
