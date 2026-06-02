import { TextField } from '@mui/material'
import React from 'react'

const Login = () => {
  return (
    <div>
        <h3>
            login page
        </h3>
       <TextField label="Name" variant="outlined" /><br /><br />
       
      <TextField label="Email" variant="outlined" /><br /><br />
       <button>submit</button>
    </div>
  )
}

export default Login