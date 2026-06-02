import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h3>MyApp</h3>&nbsp;&nbsp;
                <Link to="/login">
                 <Button variant="contained" color="success">Login</Button></Link>&nbsp;&nbsp;
                 <Link to="/">
                 <Button variant="contained" color="success">Signup</Button></Link>&nbsp;&nbsp;
                 <Link to="/state">
                 <Button variant="contained" color="success">State</Button></Link>&nbsp;&nbsp;
                 <Link to="/counter">
                 <Button variant="contained" color="success">Counter</Button></Link>&nbsp;&nbsp;
                 <Link to="/name">
                 <Button variant="contained" color="success">Name</Button></Link>&nbsp;&nbsp;
                 

            </Toolbar>
        </AppBar>
        <br /><br /><br /><br />
    </div>
  )
}

export default NavBar