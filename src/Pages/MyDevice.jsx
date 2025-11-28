
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

export default function MyDevice() {
const storedUserString = localStorage.getItem('userProfile');
const userAsObject = JSON.parse(storedUserString);

  return (

    <>
    <div className=" flex justify-center ">
      <div className='flex flex-col absolute bottom-[15%]  '>
        <div className='contained relative w-2xs m-auto'>
          <img className="" width="100%" src={userAsObject?userAsObject.DeviceImg: ''} alt="" />

        </div>

        <div className="  bottom-1/6">

          <p className='text-center mb-8'>Press the [Go to My Device] Button to perform headphone settings.</p>

          <div className="grid justify-center">
            <Button variant="contained" component={Link} to="/myDevice">Contained</Button>
            {/* <SideDrawer/> */}
      <Button
  component={Link}
  
  to="/switch"
  state={{ device: userAsObject?userAsObject.id:'' }}
  className="mt-4!  "
  variant="contained"
>
  Switch Devices
</Button>



          </div>
        </div>
      </div>
</div>




    </>

  )
}
