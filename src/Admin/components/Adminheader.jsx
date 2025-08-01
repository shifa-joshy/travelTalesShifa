import { faAddressCard, faBell, faMailBulk, faMessage, faPersonDotsFromLine, faPowerOff } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { serverurl } from '../../../services/serverurl'
import { useNavigate } from 'react-router-dom'

function Adminheader() {


// state for dropdown
const[dropdownStatus ,setDropdownStatus] =useState(false)

// state to store admin dtat

  const[details,setDetails]=useState({
    profile:"",
    username:""
  })

  const navigate =useNavigate()

  // to logout

  const handleLogout=()=>{
    sessionStorage.removeItem("existingUser")
    sessionStorage.removeItem("token")
    navigate('/')

  }


 useEffect(()=>{
    if(sessionStorage.getItem('token')){
      let user =JSON.parse(sessionStorage.getItem("existingUser"))
      setDetails({profile:user.profile ,username:user.username})
    }
  },[])

  return (
    <>
    <div className='p-3 flex justify-between items-center' style={{backgroundColor:"rgb(29, 140, 177)"}}>

    <img className='md:ms-5' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTimOWhT_24vIZT2vpUNTuJ3pPyeXPR43pYnwYyyvTM4khQkf3nW9Z5K--bcMW9M_RBodQ&usqp=CAU" alt="no image"  style={{height:'50px',width:'50px',borderRadius:"50%"}}/>
    

    <div className='flex'>
        <div className='text-white  fa-xl pt-4 md:me-20'>
            <FontAwesomeIcon className='hover:border px-2 py-1'   icon={faMailBulk} />
             <FontAwesomeIcon  className='ms-3 hover:border px-2 py-1'   icon={faBell} />
    
            <FontAwesomeIcon className='ms-3 hover:border px-2 py-1'    icon={faMessage} />
        </div>

        {/* dropdwoun-profile */}

            <div className="relative inline-block text-left">
        <div>
    <button onClick={()=>setDropdownStatus(!dropdownStatus)} type="button" className="inline-flex  justify-center gap-x-1.5 rounded-md  px-3 py-2 " id="menu-button" aria-expanded="true" aria-haspopup="true">

      <img src={details.profile==""?  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE4rqGE_FnfsZicVN1KrbfIN4-NykCmGMgKQ&s" :`${serverurl}/imageupload/${details.profile}`} alt="no image" style={{width:'40px',height:'40px',borderRadius:'50%'}} />

    </button>
  </div>

 
  {dropdownStatus &&
    <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden" role="menu" aria-orientation="vertical" aria-labelledby="menu-button" tabindex="-1">
    <div className="py-1" role="none">

     
        <a onClick={handleLogout} href="#" className="block px-4 font-bold text-xl py-2 text-sm text-gray-700 hover:bg-blue-100" role="menuitem" tabindex="-1" id="menu-item-0"><FontAwesomeIcon icon={faPowerOff} className='me-3'/>Logout</a>

     
    </div>
  </div>}

         </div>

    </div>


    </div>
    
    
    
    
    
    </>
  )
}

export default Adminheader