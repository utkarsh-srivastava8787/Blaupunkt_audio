import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
// import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Link } from 'react-router-dom';

export default function AccordionRightIcon() {
  //   const [expanded, setExpanded] = React.useState(false);


  return (
    <div className="max-w-11/12 mx-auto">
      <h2 className='text-4xl my-7'>Activity</h2>
      <AccordionSummary component={Link} to="/menu"
        sx={{ padding: '15px', border: '1px solid grey', backgroundColor: '#d3d3d345', borderRadius: '6px', marginTop: '20px' }}
      >
        {/* <Typography component="span">Collapsible Group Item #3</Typography> */}

        <ExpandMoreIcon sx={{ transform: 'rotate(270deg)', position: 'absolute', top: '15px', right: '10px' }} />

        <div className='w-11/12  '>
          <h2 className='text-lg mb-2 '>Logs and Badges </h2>
          <p>Look back through your music experiance with audio devices from different perespectives.</p>
          <img style={{ margin: "auto", marginTop: ' 15px ' }} className='rounded-xl translate-x-3.5' width="90%" src="https://thumbs.dreamstime.com/b/headphone-display-eyecatching-illustration-variety-headphones-overear-to-wireless-price-slashes-indicating-379589246.jpg" alt="" />
        </div>
      </AccordionSummary>
      <AccordionSummary component={Link} to="/menu"
        sx={{ padding: '15px', border: '1px solid grey', backgroundColor: '#d3d3d345', borderRadius: '6px', marginTop: '20px' }}
      >
        {/* <Typography component="span">Collapsible Group Item #3</Typography> */}

        <ExpandMoreIcon sx={{ transform: 'rotate(270deg)', position: 'absolute', top: '15px', right: '10px' }} />

        <div className='w-11/12  '>
          <h2 className='text-lg mb-2 '>Listening History </h2>
          <p>Do you remember the music you often listen to at night ?</p>
          <img style={{ margin: "auto", marginTop: ' 15px ' }} className='rounded-xl translate-x-3.5' width="90%" src="https://pbs.twimg.com/media/G5NdAByaEAA2QZ4.jpg" alt="" />
        </div>
      </AccordionSummary>

      <h2 className='text-2xl font-bold mt-3.5 mb-2.5 '> Usage Tips</h2>
        <AccordionSummary className='py-0!' component={Link} to="/menu"
          sx={{ padding: '15px', border: '1px solid grey', backgroundColor: '#d3d3d345', borderRadius: '6px', marginTop: '20px' }}
        >
          {/* <Typography component="span">Collapsible Group Item #3</Typography> */}
          <span className='absolute right-8'>
            See All
          </span>
          <ExpandMoreIcon sx={{ transform: 'rotate(270deg)', position: 'absolute', top: '13px', right: '10px' }} />
          <div className='w-11/12  '>
            <h2 className='text-lg mb-2 '>Tips for You </h2>
            {/* <p>Do you remember the music you often listen to at night ?</p> */}
            {/* <img style={{ margin:"auto", marginTop:' 15px ' }} className='rounded-xl translate-x-3.5' width="90%" src="https://pbs.twimg.com/media/G5NdAByaEAA2QZ4.jpg" alt="" /> */}
          </div>
        </AccordionSummary>

    </div>
  );
}
