import React from 'react'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Button } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import HeadsetIcon from '@mui/icons-material/Headset';

export default function Account() {
    const back =useNavigate()
  return (
    <div>
        <Button  onClick={()=>   back(-1) } className='flex justify-start! gap-2.5 bg-[#d3d3d340]! py-2! w-[100%] mb-4' variant='default'>
       <ArrowBackIcon />  <span className='text-[18px]'>Account</span>
       
        </Button>
        <Button className="flex justify-start! gap-2.5 mt-5! px-2.5 items-center w-[100%] border-b-1!">
<HeadsetIcon sx={{ fontSize:'40px'}} />
<span className='text-black'> Guest</span>
</Button>
<div className="align-middle">
        <img  className='mx-auto' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGqpLkDmfxBRxycg9kG5pbJOh9P4Nkk18P7Vbl4RD6ymUALMjoCaTCLWss75M9pUKrTi8&usqp=CAU" alt="" />
       <div className="flex justify-center">
        <Button component={Link} to="/signIn" variant='contained'>Sign In</Button>
        </div>
    </div>
    </div>
  )
}