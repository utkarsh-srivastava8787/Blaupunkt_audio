import React from 'react'
import Card from '@mui/material/Card';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AccordionSummary from '@mui/material/AccordionSummary';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Link } from 'react-router-dom';

export default function Menu() {
  return (
    <div className='w-11/12 container m-auto'>

      <h2 className='text-lg mt-2' >Information</h2>
      <Card sx={{ maxWidth: '100%', border: 'solid 1px lightgrey', height: "250px", marginTop: '15px', borderRadius: "8px" }}>

      </Card>
      <AccordionSummary component={Link} to="/menu"
        sx={{ border: '1px solid grey', backgroundColor: '#d3d3d345', borderRadius: '6px', margin: '20px 0' }}
      >
        {/* <Typography component="span">Collapsible Group Item #3</Typography> */}

        <ExpandMoreIcon sx={{ transform: 'rotate(270deg)', position: 'absolute', top: '15px', right: '10px' }} />
        <div className='w-11/12  '>
          <h2 className='text-lg mb-2 '>Help </h2>
          {/* <p>Do you remember the music you often listen to at night ?</p> */}
          {/* <img style={{ margin:"auto", marginTop:' 15px ' }} className='rounded-xl translate-x-3.5' width="90%" src="https://pbs.twimg.com/media/G5NdAByaEAA2QZ4.jpg" alt="" /> */}
        </div>
      </AccordionSummary>

      <AccordionSummary component={Link} to="/menu"
        sx={{ border: '1px solid grey', backgroundColor: '#d3d3d345', borderRadius: '6px', marginTop: '20px' }}
      >
        {/* <Typography component="span">Collapsible Group Item #3</Typography> */}

        <ExpandMoreIcon sx={{ transform: 'rotate(270deg)', position: 'absolute', top: '15px', right: '10px' }} />
        <div className='w-11/12  '>
          <h2 className='text-lg mb-2 '>Backup and restore settings and data </h2>
          {/* <p>Do you remember the music you often listen to at night ?</p> */}
          {/* <img style={{ margin:"auto", marginTop:' 15px ' }} className='rounded-xl translate-x-3.5' width="90%" src="https://pbs.twimg.com/media/G5NdAByaEAA2QZ4.jpg" alt="" /> */}
        </div>
      </AccordionSummary>

      <AccordionSummary component={Link} to="/menu"
        sx={{ border: '1px solid grey', backgroundColor: '#d3d3d345', borderRadius: '6px', marginTop: '20px' }}
      >

        <ExpandMoreIcon sx={{ transform: 'rotate(270deg)', position: 'absolute', top: '15px', right: '10px' }} />
        <div className='w-11/12  '>
          <h2 className='text-lg mb-2 '>About this app </h2>
          {/* <p>Do you remember the music you often listen to at night ?</p> */}
          {/* <img style={{ margin:"auto", marginTop:' 15px ' }} className='rounded-xl translate-x-3.5' width="90%" src="https://pbs.twimg.com/media/G5NdAByaEAA2QZ4.jpg" alt="" /> */}
        </div>
      </AccordionSummary>


    </div>
  )
}
