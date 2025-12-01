import React from 'react'

const App = () => {

  const submithandler=(elem)=>{
    elem.preventDefault()
    console.log('hi')
  }
  return (
    <div>
    <form onSubmit={(elem)=>{
      submithandler(elem)
    }} >
      <input type="text" placeholder='enter you name' />
      
      <button>submit</button>
    </form>
    </div>
  )
}

export default App
