import React from 'react'

// import './App.css'
import { logo } from "../assets/Utils/Svg"
import SideDrawer from '../Snippets/SideDrawer';
import BottomDrawer from '../Snippets/BottomDrawer';

export default function Header() {
  return (
    <div>
         <div className='flex justify-between p-6'>
      
                          <span >
                            <a href="/">
                              {logo}
                              </a>
      
                          </span>
      <div>
                            <BottomDrawer/>
                            </div>
                      </div>    
    </div>
  )
}
