import { useState } from 'react'
import { userContext} from './userContext'
import Profile from './Profile'
import './App.css'

function App() {
 const user ={
    name: 'Anna',
    age: 18,
  }

  return (
    <>
     <>
     <userContext.Provider value={user}>
      <Profile/>
      </userContext.Provider>
    </>
    </>
  )
}

export default App
