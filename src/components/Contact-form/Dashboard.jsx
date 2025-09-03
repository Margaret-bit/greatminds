import React from 'react'
import img from '../../assets/profile-pic.jpg'
import { RxDropdownMenu } from "react-icons/rx";
import { MdOutlineSettings } from "react-icons/md";
import { FaRegCircleUser } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import {Dashboard_container,Profile_holder , Dashboard_container_wrapper,Hader_holder ,Sidebar_container} from './DashboardStyle'
const Dashboard = () => {
  return (
   <Dashboard_container>
    <Dashboard_container_wrapper >
     <Hader_holder>
        <h2>DASHBOARD</h2>
        <Profile_holder >
          <FaRegCircleUser  className='profile_icon' />
          <RxDropdownMenu  className='drop_dwn_icon' />
        </Profile_holder>
        
     </Hader_holder>
     
     <Sidebar_container >
        
         <h2>Contacts </h2>
         <MdOutlineSettings className='settings' />
     </Sidebar_container>
    </Dashboard_container_wrapper>
   </Dashboard_container>
  )
}

export default Dashboard