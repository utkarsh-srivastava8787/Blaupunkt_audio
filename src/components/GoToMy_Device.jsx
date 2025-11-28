import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Button } from '@mui/material';


export default function GoToMy_Device() {
    const [value, setValue]=useState('')
    const editDetails= JSON.parse(localStorage.getItem('userProfile'))
const inputHandle=(e)=>{
    e.target.defualt
setValue(
    e.target.value
)


}

  return (
    
    <div>
      
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch',display:'grid',gap:'10px',justifyContent:"center" } }}
      noValidate
      autoComplete="off" 
    >  
<img width="60%" className='m-auto'  src={editDetails.DeviceImg} alt="" />
<h2 className=' text-center mb-4'>{editDetails.name}</h2>
<div className="flex justify-center items-center ">
      <TextField
          
          id="outlined-required"
          label="Edit Device"
        //   defaultValue={editDetails.name}
          onChange={inputHandle}
          value={value}


        />
        <Button onClick={()=>{
        editDetails.name=value
        setValue('')
         localStorage.setItem('userProfile', JSON.stringify(editDetails));
        }} className='py-0! h-10' variant='contained'>
            Submit
        </Button>
        </div>
        </Box>

    </div>
  )
}

