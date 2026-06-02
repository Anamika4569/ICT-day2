import { Button } from '@mui/material';
import React, { useState } from 'react'

const Counter = () => {
    const [count, setCount]= useState(0);

  return (
    <div>
        <h1>COUNTER {count}</h1>

        <Button variant='contained'onClick={()=> setCount(count+1)}> Increment </Button> &nbsp;&nbsp;
        <Button variant='contained'onClick={()=> setCount(count-1)}> Decrement </Button>
    </div>
  )
}

export default Counter