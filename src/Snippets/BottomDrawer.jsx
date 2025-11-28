import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';

import AccordionSummary from '@mui/material/AccordionSummary';
import { Link } from 'react-router-dom';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { CiMenuKebab } from "react-icons/ci";

// import { CiMenuKebab } from "react-icons/ci";


export default function BottomDrawer() {
  const [state, setState] = React.useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });

  const toggleDrawer = (anchor, open) => (event) => {
    console.log("anchor" + anchor)
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const list = (anchor) => (
    <Box
      sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 250 }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <div className='w-11/12 m-auto grid  pb-2.5 '>
        <AccordionSummary component={Link} to="/account"
          sx={{ border: '1px solid grey', backgroundColor: '#d3d3d345', borderRadius: '6px', marginTop: '15px' }}
        >
          {/* <Typography component="span">Collapsible Group Item #3</Typography> */}
          <span className='absolute right-8'>
            See All
          </span>
          <ExpandMoreIcon sx={{ transform: 'rotate(270deg)', position: 'absolute', top: '13px', right: '10px' }} />
          <div className='w-11/12  '>
            <h2 className='text-lg  '>Account </h2>
            {/* <p>Do you remember the music you often listen to at night ?</p> */}
            {/* <img style={{ margin:"auto", marginTop:' 15px ' }} className='rounded-xl translate-x-3.5' width="90%" src="https://pbs.twimg.com/media/G5NdAByaEAA2QZ4.jpg" alt="" /> */}
          </div>
        </AccordionSummary>
      
      </div>
    </Box>
  );

  return (
    <div>
      {['bottom'].map((anchor) => (
        <React.Fragment key={anchor}>
          <Button className="!text-[30px]" onClick={toggleDrawer(anchor, true)}><CiMenuKebab /></Button>

          {/* <Button sx={{ mt: 2 }} variant='contained'  onClick={toggleDrawer(anchor, true)}>Switch Devices</Button> */}
          <Drawer
            anchor={anchor}
            open={state[anchor]}
            onClose={toggleDrawer(anchor, false)}
          >
            {list(anchor)}
          </Drawer>
        </React.Fragment>
      ))}
    </div>
  );
}
