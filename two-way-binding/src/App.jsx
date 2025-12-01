import React, { useState } from 'react'

const App = () => {


  const [title,setTitle] = useState('')

  const submithandler=(elem)=>{
    elem.preventDefault()
    console.log('hi')
  }
  return (
    <div>
    <form onSubmit={(elem)=>{
      submithandler(elem)
    }} >
      <input type="text" placeholder='enter you name' value={title} 
      onChange={(e)=>{
        setTitle(e.target.value)
      }}
      />
      
      <button>submit</button>
    </form>
    </div>
  )
}

export default App
