import React from 'react'

const App = () => {
  localStorage.setItem('user','vikas')
 const name = localStorage.getItem('user')
 console.log(name)
  return (
    <div>
      app
    </div>
  )
}

export default App
