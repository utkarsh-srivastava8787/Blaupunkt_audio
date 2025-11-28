import * as React from 'react';
import Box from '@mui/material/Box';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ExploreOutlinedIcon from '@mui/icons-material/ExploreOutlined';
import HeadphonesOutlinedIcon from '@mui/icons-material/HeadphonesOutlined';
import { Link } from 'react-router-dom';
import { useLocation } from "react-router-dom";
import { useEffect, useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';

export default function Bottom() {
   const location= useLocation()
  //   const locations={ 
  //   "/":"0",
  //   '/explore':'1',
  //   '/menu':'2'
  //  }
  //  console.log('location',locations[location.pathname])

  // const [value, setValue] = useState(locations[location.pathname]);
  // console.log('value', value)
 
const locations = { 
    "/": 0,
    "/explore": 1,
    "/menu": 2
  };

  const value = locations[location.pathname] ?? 0;
 
//   function getPathIndex(path){
//    const location = useLocation();
   

  
// switch(path){
// case '/':
// return 0;
// case '/explore':
//   return 1;
// case '/menu':
//   return 2
//   default:
//     return 0;
// }
// }  
// useEffect(()=>{

//   if(location.pathname=='/'){
//     setValue(0)
//     // console.log(location.path)
//   }
//   else if(location.pathname=='/explore'){
//     setValue(1)
//     // console.log(location.path)
//   }
//  else if (location.pathname === '/menu') {
//       setValue(2);
//     }
// },[location.pathname])

  return (
  <>
    <Box 
  sx={{
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    p: 2,
    bgcolor: 'background.paper',
    boxShadow: 3,
  }} 
  
>
  <BottomNavigation
    showLabels
    value={value}
    onChange={(event, newValue) => {setValue(newValue)
      console.log('evnt',location.pathname)

    }}
  >
    <BottomNavigationAction label="My Device" icon={<HeadphonesOutlinedIcon />} component={Link} to="/" />

    <BottomNavigationAction label="Explore" icon={<ExploreOutlinedIcon />} component={Link} to="/explore" />
    <BottomNavigationAction label="Menu" icon={<MenuIcon />} component={Link} to="/menu" />
  </BottomNavigation>
</Box>
</>

  );
}
