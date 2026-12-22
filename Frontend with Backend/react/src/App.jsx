import React, { useState } from 'react'
import axios from 'axios'

const App = () => {

  let [firstname,setFirstname]=useState("")
  let [lastname,setLastname]=useState("")
  let [email,setEmail]=useState("")
  let [password,setPassword]=useState("")

  let handlesubmit=()=>{
    axios.post{"http://localhost:3000"}
    console.log(firstname,lastname,email,password);
  }

  return (
    <div>
      <input onChange={(e)=>setFirstname(e.target.value)} type="text" placeholder='first name' />
      <input onChange={(e)=>setLastname(e.target.value)} type="text" placeholder='last name' />
      <input onChange={(e)=>setEmail(e.target.value)} type="text" placeholder='email' />
      <input onChange={(e)=>setPassword(e.target.value)} type="text" placeholder='password' />
      <button onClick={handlesubmit}>submit</button>
    </div>
  )
}

export default App