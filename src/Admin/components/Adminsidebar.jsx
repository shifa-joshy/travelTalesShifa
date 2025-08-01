import { faArrowAltCircleLeft, faArrowAltCircleRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { serverurl } from '../../../services/serverurl'
import { adminProfileUpdateStatusContext } from '../../context/Contextshare'

function Adminsidebar() {


   // state to store admin dtat

  const[details,setDetails]=useState({
    profile:"",
    username:""
  })

  //destructure  state of contextapi
   const{adminProfileUpdateStatus}=useContext(adminProfileUpdateStatusContext)







   // to get admin data

  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      let user =JSON.parse(sessionStorage.getItem("existingUser"))
      setDetails({profile:user.profile ,username:user.username})
    }
  },[adminProfileUpdateStatus])


  return (
    <>
    
    <div className='bg-gray-800 w-full md:h-screen flex items-center flex-col'>
         <div className='my-5 flex'>

             <img src={details.profile==""?  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE4rqGE_FnfsZicVN1KrbfIN4-NykCmGMgKQ&s" :`${serverurl}/imageupload/${details.profile}`} alt="no image" style={{width:'50px',height:'50px',borderRadius:'50%'}} />

             <h1 className='text-2xl text-white  ms-5'>{details.username}</h1>
             

        </div>

    <div className='bg-gray-300 border border-gray-900 w-full' style={{height:'20px'}}></div>

    <ul className='text-white text-xl mt-5'>
        
        <Link to={'/admin-dashboard'}><li className='mt-4 hover:border rounded-xl hover:underline px-4 py-3' ><FontAwesomeIcon icon={faArrowAltCircleRight}/>  Dashboard</li></Link>

        <Link to={'/admin-users'}><li className='mt-4 hover:border rounded-xl hover:underline px-4 py-3'><FontAwesomeIcon icon={faArrowAltCircleRight}/>  User Management</li></Link>

        <Link to={'/admin-blogs'}><li className='mt-4 hover:border rounded-xl hover:underline px-4 py-3'><FontAwesomeIcon icon={faArrowAltCircleRight}/>  Blog Management</li></Link>

       <Link to={'/admin-news'}> <li className='mt-4 hover:border rounded-xl hover:underline px-4 py-3'><FontAwesomeIcon icon={faArrowAltCircleRight}/>  Upcoming Events</li></Link>

       <Link to={'/admin-settings'}> <li className='mt-4 hover:border rounded-xl hover:underline px-4 py-3'><FontAwesomeIcon icon={faArrowAltCircleRight}/>  Settings</li></Link>
    </ul>




    </div>

    </>
  )
}

export default Adminsidebar