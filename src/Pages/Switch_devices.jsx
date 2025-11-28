import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'; import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button'
import { useLocation, useNavigate } from 'react-router-dom';
import plus from '../assets/Utils/plus.png'
import { useState } from 'react';


export default function Switch_devices() {
  const location = useLocation();
  const { getDevice } = location.state || {};

  console.log("Device received:", getDevice);
  const navigate = useNavigate()
  const userAsObject = JSON.parse(localStorage.getItem('userProfile') || '{}');

  const [active, setActive] = useState(userAsObject ? userAsObject.id : 1)

  const theme = useTheme();
  const devices = [
    { name: "BTW300 Moksha Turbopods ", DeviceImg: "https://blaupunktaudio.in/cdn/shop/files/1_314934d2-1353-48f9-87e6-c818562f3562.jpg?v=1756987216", id: "1" },
    { name: "BTW250 Moksha True ANC ", DeviceImg: "https://blaupunktaudio.in/cdn/shop/products/recertified-almost-new-btw07-moksha-anc-bk-blaupunkt-india-1.png?v=1710491823", id: "2" },
    { name: "BTW300 Xtreme Moksha", DeviceImg: "https://blaupunktaudio.in/cdn/shop/files/1WHITE.jpg?v=1760365841", id: "3" },
  ]


  const selectItem = (e) => {
    setActive(e.id)
    localStorage.setItem('userProfile', JSON.stringify(e));
  }
  const findBlutooth =()=>{
  navigator.bluetooth.requestDevice({
  acceptAllDevices: true
})
.then(device => {
  console.log("Device selected:", device.name);
})
.catch(error => {
  console.error("Bluetooth error:", error);
});

  }
  return (
    <>

      <Button onClick={() => {
        navigate(-1)
      }} sx={{ width: "100%", justifyContent: "left", borderColor: "black", color: "black", borderLeft: "0", borderRight: "0", borderRadius: "0" }} variant="outlined"><KeyboardArrowDownIcon />Outlined</Button>
      {devices.map((device) => (
        <Card onClick={() => selectItem(device)} key={device.id} sx={{ display: 'flex', justifyContent: 'center', gap: '20px', paddingInline: "15px", margin: "10px 0" }}>
          <CardMedia
            component="img"
            sx={{ width: 110 }}
            image={device.DeviceImg}
            alt="Live from space album cover"
          />
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ flex: '1 0 auto' }}>
              <Typography component="div" variant="h6">
                {device.name}
              </Typography>
              <Typography
                variant="subtitle1"
                component="div"
                sx={{ color: 'text.secondary' }}
              >
                {active === device.id ? 'selected' : ''}
              </Typography>
            </CardContent>

          </Box>

        </Card>
      ))}

      <Button onClick={findBlutooth} className='fixed! bottom-24!  right-0' variant="text" color="primary">
        <img className='w-[50px]' src={plus} alt="" />
      </Button>
    </>

  );
}
