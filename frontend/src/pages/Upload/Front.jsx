import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import Switch from '@mui/material/Switch';

import { useState } from 'react';


function Front(){

    const [category, setCategory]=useState('');
    const [files,setFiles]=useState([]);
    

    const hadleCategoryChange=(event)=>{
      setCategory(event.target.value)
      console.log(category)
    }

    const handleUploadFiles=(event)=>{
       setFiles([...event.target.files])
    }

    const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
    });

  return(
    <>
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' }, display: 'flex',flexDirection: 'column', alignItems: 'center',minHeight: '100vh' }}
      noValidate
      autoComplete="off"
      
    >
    <h2>Fill reimbursement details</h2>
      <TextField style={{display:'block', margin:'50px'}} id="outlined-basic" label="Activity Name" variant="outlined" />
        <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Category</InputLabel>
            <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="Category"
                onChange={hadleCategoryChange}
                value={category}
            >
                <MenuItem value="event">Event</MenuItem>
                <MenuItem value="living">Living Expense</MenuItem>
                <MenuItem value="education">Educational</MenuItem>
                <MenuItem value="travel">Travel</MenuItem>
            </Select>
        </FormControl>
        <TextField  style={{display:'block', margin:'50px'}} id="outlined-basic" label="Amount" variant="outlined" />
         <Button
        component="label"
        role={undefined}
        variant="contained"
        tabIndex={-1}
        startIcon={<CloudUploadIcon />}
         style={{display:'block', margin:'50px'}}
        >
         Upload files
        <VisuallyHiddenInput
            type="file"
            onChange={handleUploadFiles}
            multiple
             style={{display:'block', margin:'50px'}}
        />
    </Button>
    <TextField id="outlined-basic" label="Comments" variant="outlined" />
    <Button variant="contained">Submit Request</Button>
    </Box>
    </>
  );
}

export default Front;