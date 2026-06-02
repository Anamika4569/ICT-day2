import { Button, TextField } from '@mui/material'
import React from 'react'
import { useState } from 'react'

const StateBasics = () => {
    
   var[name,setName]=useState("USER")
    var[a,seta]= useState() 
    const inputHandler=(e)=>{
        console.log(e.target.value)
        setName(e.target.value)
    }        
    const clickadd =() => {
            
            seta(name)
        }
  return (
    <div>
        <h1>WELCOME {a}</h1>
        <TextField label="Enter your name" onChange={inputHandler}/><br /><br />
        <Button variant="contained" onClick={clickadd}>ADD NAME</Button>
    </div>
  )
}

export default StateBasics