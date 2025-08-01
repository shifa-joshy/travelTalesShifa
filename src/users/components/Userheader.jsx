import { faAddressCard, faBars, faPowerOff, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { userProfileUpdateStatusContext } from '../../context/Contextshare'
import { serverurl } from '../../../services/serverurl'

function Userheader() {
   // state for click bars
  const[cliskStatus ,setClickStatus]=useState(false)

  // state for dropdown
  const[dropdownStatus ,setDropdownStatus] =useState(false)

  // state to accept token fROm browser
  const[token,setToken]=useState("")

  // state to accept user profile fROm browser
  const[userprofile,setUserprofile]=useState("")
  // console.log(userprofile);


//call context state value
    
  const{userProfileUpdateStatus}=useContext(userProfileUpdateStatusContext)

   const navigate =useNavigate()
   
  
  // fun to logout
   const handleLogout=()=>{
    sessionStorage.removeItem("existingUser")
    sessionStorage.removeItem("token")
    navigate('/')

  }


  // to ckeck/access token exit or not while loading page 

  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      setToken(sessionStorage.getItem('token'))
      setUserprofile(JSON.parse(sessionStorage.getItem('existingUser')).profile)
    }
  },[userProfileUpdateStatus])


  return (

    <>

     <div className='p-3 flex justify-between items-center ' style={{backgroundColor:"rgb(29, 140, 177)"}}>

          <img className='md:ms-5' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTimOWhT_24vIZT2vpUNTuJ3pPyeXPR43pYnwYyyvTM4khQkf3nW9Z5K--bcMW9M_RBodQ&usqp=CAU" alt="no image"  style={{height:'80px',width:'80px',borderRadius:"50%"}}/>
          
  
       
         <div className='hidden md:flex' >

 {/* dropdwoun-profile */}

            <div className="relative inline-block text-left">
        <div>
    <button onClick={()=>setDropdownStatus(!dropdownStatus)} type="button" className="inline-flex  justify-center gap-x-1.5 rounded-md  px-3 py-2 " id="menu-button" aria-expanded="true" aria-haspopup="true">

      <img src={userprofile == ""? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE4rqGE_FnfsZicVN1KrbfIN4-NykCmGMgKQ&s" : userprofile.startsWith('https')?userprofile: `${serverurl}/imageupload/${userprofile}`}style={{width:'60px',height:'60px',borderRadius:'50%'}} />

    </button>
  </div>

 
  {dropdownStatus &&
    <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden" role="menu" aria-orientation="vertical" aria-labelledby="menu-button" tabindex="-1">
    <div className="py-1" role="none">

     <Link to={'/profile'}> <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-100" role="menuitem" tabindex="-1" id="menu-item-0"><FontAwesomeIcon icon={faAddressCard} className='me-3'/>Profile</a></Link>

       <a type='button' onClick={handleLogout} href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-100" role="menuitem" tabindex="-1" id="menu-item-0"><FontAwesomeIcon icon={faPowerOff} className='me-3'/>Logout</a>

     
    </div>
  </div>}

         </div>
     </div>
      {/* dropdwoun -profile */}

       <div className='md:hidden flex'>
              <div className="relative inline-block text-left">
          <div>
      <button onClick={()=>setDropdownStatus(!dropdownStatus)} type="button" className="inline-flex  justify-center gap-x-1.5 rounded-md  px-3 py-2 " id="menu-button" aria-expanded="true" aria-haspopup="true">
  
        <img src={userprofile == ""? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE4rqGE_FnfsZicVN1KrbfIN4-NykCmGMgKQ&s" : userprofile.startsWith('https')?userprofile: `${serverurl}/imageupload/${userprofile}`} style={{width:'50px',height:'50px',borderRadius:'50%'}} />
  
      </button>
    </div>
  
   
    {dropdownStatus &&
      <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden" role="menu" aria-orientation="vertical" aria-labelledby="menu-button" tabindex="-1">
      <div className="py-1" role="none">
  
        <Link to={'/profile'}><a href="#" className="block px-4 py-2 text-sm hover:bg-blue-100 text-gray-700" role="menuitem" tabindex="-1" id="menu-item-0"><FontAwesomeIcon icon={faAddressCard} className='me-3'/>Profile</a></Link>
  
         <a type='button' onClick={handleLogout} href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-100" role="menuitem" tabindex="-1" id="menu-item-0"><FontAwesomeIcon icon={faPowerOff} className='me-3'/>Logout</a>
  
       
      </div>
    </div>}
  
           </div>
           </div>

      </div>




      <nav style={{backgroundColor:"rgb(29, 140, 177)"}}>

          <div className='md:hidden ps-4'>
             <span onClick={()=>setClickStatus(!cliskStatus)} className='text-3xl text-white'><FontAwesomeIcon icon={faBars}/></span>
             </div>

        
          {cliskStatus && <ul className='text-white text-xl font-bold '>
  
                <Link to={'/user-home'}><li className='px-3'>Home</li></Link>
               <Link to={'/user-inbox'}> <li className='px-3'>Inbox</li></Link>
               <Link to={'/resources'}><li className='px-3'>Resources</li></Link>
               <Link to={'/contacts'}><li className='px-3 pb-4'>Contact</li></Link>
  
        </ul>}
        

       <div className='md:flex hidden flex justify-center ' style={{marginTop:"-70px"}}>
         <ul className=' text-white font-bold text-2xl md:flex hidden justify-center pb-5'>
  
                <Link to={'/user-home'}><li className='px-10 py-2 hover:border hover:border-white hover:rounded-4xl'>Home</li></Link>
               <Link to={'/user-inbox'}> <li className='px-10 py-2 hover:border hover:border-white hover:rounded-4xl'>Inbox</li></Link>
               <Link to={'/resources'}><li className='px-10 py-2 hover:border hover:border-white hover:rounded-4xl'>Resources</li></Link>
               <Link to={'/contacts'}><li className='px-10 py-2 hover:border hover:border-white hover:rounded-4xl'>Contact</li></Link>
  
        </ul>
       </div>


         

      
   </nav>

    
    
    
    
    
    
    </>
  )
}

export default Userheader