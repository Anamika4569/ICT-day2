import React, { useState } from 'react';
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  RadioGroup,
  Radio,
  TextField,
  Button
} from '@mui/material';

const Signup = () => {
  const [value, setValue] = useState('');

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  return (
    <div>
      <h3>Sign Up</h3>

      <TextField label="Name" variant="outlined" />
      <br />
      <br />
      <TextField label="email" variant="outlined" />
      <br />
      <br />

      <TextField label="Phone number" variant="outlined" />
      <br />
      <br />
       <TextField label="Password" variant="outlined" />
      <br />
      <br />

      <FormControl>
        <FormLabel id="age-label">Are you above 18?</FormLabel>

        <RadioGroup
          aria-labelledby="age-label"
          name="controlled-radio-buttons-group"
          value={value}
          onChange={handleChange}
        >
          <FormControlLabel
            value="yes"
            control={<Radio />}
            label="Yes"
          />
          <FormControlLabel
            value="no"
            control={<Radio />}
            label="No"
          />
        </RadioGroup>
      </FormControl><br /><br />
      <Button variant="contained">SignUp</Button>
    </div>
  );
};

export default Signup;