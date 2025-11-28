import React from 'react'
import { Link } from 'react-router-dom'


export default function Accordian(props) {
    const [link,showAll,iconName,accordianTitle ]=props
  return (
    <div>
        
          <AccordionSummary component={Link} to="/menu"
          sx={{ padding: '15px', border: '1px solid grey', backgroundColor: '#d3d3d345', borderRadius: '6px', marginTop: '20px' }}
        >
          {/* <Typography component="span">Collapsible Group Item #3</Typography> */}
          <span className='absolute right-8'>
            See All
          </span>
          <ExpandMoreIcon sx={{ transform: 'rotate(270deg)', position: 'absolute', top: '28px', right: '10px' }} />
          <div className='w-11/12  '>
            <h2 className='text-lg mb-2 '>Tips for You </h2>
            {/* <p>Do you remember the music you often listen to at night ?</p> */}
            {/* <img style={{ margin:"auto", marginTop:' 15px ' }} className='rounded-xl translate-x-3.5' width="90%" src="https://pbs.twimg.com/media/G5NdAByaEAA2QZ4.jpg" alt="" /> */}
          </div>
        </AccordionSummary>
    </div>
  )
}
