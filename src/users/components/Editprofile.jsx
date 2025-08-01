import { faPen, faPenToSquare, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect, useState } from 'react'
import { userProfileUpdateStatusContext } from '../../context/Contextshare'
import { serverurl } from '../../../services/serverurl'
import { toast, ToastContainer } from 'react-toastify'
import { editProfileApi } from '../../../services/AllApis'

function Editprofile() {

  // state to open modal
    const [offCanvasStatus,setOffCanvasStatus] =useState(false)


 // state for user datils in inpt form
const[userdetails,setuserdetails]=useState({
          username:"",
          password:"",
          confirmPassword:"",
          bio:"",
          profile:""
         })
//  console.log(userdetails);
         

 const[token,setToken]=useState("")
 
 const[existingProfile,setExistingProfile]=useState("")

 const[preview,setPreview]=useState("")


//  call context state function
const{setuserProfileUpdateStatus}=useContext(userProfileUpdateStatusContext)
// ..........................................

// fun to get upload profile pic
const handleUpload=(e)=>{
  setuserdetails({...userdetails,profile:e.target.files[0]})

  if(e.target.files[0]!=""){
    const url =URL.createObjectURL(e.target.files[0])
    setPreview(url)
  }
}
// console.log(preview);


// to rest
const handleReset=()=>{
 if(sessionStorage.getItem('token')){
    //  const tok = sessionStorage.getItem('token')
    //  setToken(tok)
     let user =JSON.parse(sessionStorage.getItem('existingUser'))
      setuserdetails({...userdetails,username:user.username,password:user.password,confirmPassword:user.password,bio:user.bio})
      setExistingProfile(user.profile)

  }
  setPreview("")
}



// fun to edit -submit new userdata

const handleSubmit=async()=>{

  const{username,password,confirmPassword,bio}=userdetails

  if(!username|| !password || !confirmPassword || !bio){
    toast.info('please fill completley')
  }
  else{
    if(password != confirmPassword){
      toast.warning('password in not matching')
    }
    else{

       //  create reqHeader
          const reqHeader ={
            "Authorization":`Bearer ${token}`
          }

       if(preview){

        const reqBody = new FormData()
 
         for(let key in userdetails){

          if(key != 'confirmPassword')
          {
            reqBody.append(key , userdetails[key])
          }
         }

    const result = await editProfileApi(reqBody,reqHeader)
     console.log(result);

         if(result.status == 200){
          toast.success('updated successfully')
          sessionStorage.setItem("existingUser",JSON.stringify(result.data))
          setuserProfileUpdateStatus(result)
          setOffCanvasStatus(false)
         }
         else{
          toast.error('something went wrong')
         }
         

       }

       else{

   const result = await editProfileApi({username , password ,bio, profile:existingProfile },reqHeader)
   console.log(result);

          if(result.status == 200){
          toast.success('updated successfully')
          sessionStorage.setItem("existingUser",JSON.stringify(result.data))
         setuserProfileUpdateStatus(result)
          setOffCanvasStatus(false)


         }
         else{
          toast.error('something went wrong')
         }
       }
    }
  }
}





//  to access existing user data
      
 useEffect(()=>{
 
   if(sessionStorage.getItem('token')){
      const tok = sessionStorage.getItem('token')
      setToken(tok)
      const user =JSON.parse(sessionStorage.getItem('existingUser'))
      setuserdetails({...userdetails,username:user.username,password:user.password,confirmPassword:user.password,bio:user.bio})
      setExistingProfile(user.profile)
 
   }
 },[]) 


  return (
    <>

     <div >
      <button onClick={()=>setOffCanvasStatus(true)}  className='px-4 py-3 mt-5 text-2xl ms-10 border border-blue-500  rounded-3xl hover:bg-blue-500 hover:text-white text-blue-600 font-serif '>
          <FontAwesomeIcon  icon={faPenToSquare} /> Edit Profile
      </button>
   </div>

   
    {offCanvasStatus &&

    <div class="relative z-10" aria-labelledby="drawer-title" role="dialog" aria-modal="true">
 
    <div class="fixed inset-0 bg-gray-500/75 transition-opacity" aria-hidden="true"></div>

  

    <div className='bg-white h-full  w-90 z-50 fixed bottom-0 right-0'>
      {/* head */}
     <div className='flex  p-4 text-blue-500 font-serif justify-between'>
      <h1 className='text-2xl'>Edit User Profile</h1>
      <FontAwesomeIcon onClick={()=>setOffCanvasStatus(false)} icon={faXmark} className='fa-2x'/>
     </div>

      {/* body */}

    <div className='my-10 flex justify-center items-center'>
       <label htmlFor="edituserprofile">

        <input onChange={(e)=>handleUpload(e)} type="file" style={{display:'none'}} id='edituserprofile' />


       {existingProfile ==""?

            <img src={preview?preview:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE4rqGE_FnfsZicVN1KrbfIN4-NykCmGMgKQ&s"} alt="no img" style={{width:'200px',height:'200px',borderRadius:'50%'}} />
        
         : existingProfile.startsWith('https') ?

         <img src={preview?preview:`${existingProfile}`} alt="no img" style={{width:'200px',height:'200px',borderRadius:'50%'}} />

         :
         <img src={preview?preview:`${serverurl}/imageupload/${existingProfile}`} alt="no img" style={{width:'200px',height:'200px',borderRadius:'50%'}} />
        
        }

       <div style={{marginLeft:'140px',marginTop:'-45px'}}> <FontAwesomeIcon icon={faPen} className='p-3 bg-blue-400 text-white ' /></div>
       </label>


    </div>

    <div className='md:mb-3 mb-1 px-3'>
      <input value={userdetails.username} onChange={(e)=>setuserdetails({...userdetails,username:e.target.value})} type="text" placeholder='Username' className='p-2 w-full bg-white border border-blue-500 rounded ' />
    </div>
     <div className='md:mb-3 mb-1 px-3'>

      {userdetails.password !=='googlepassword' &&
      <input value={userdetails.password} onChange={(e)=>setuserdetails({...userdetails,password:e.target.value})} type="text" placeholder='Password' className='p-2 w-full bg-white border border-blue-500 rounded ' />}

    </div>
     <div className='md:mb-3 mb-1 px-3'>

     {userdetails.password !=='googlepassword' &&
      <input value={userdetails.confirmPassword} onChange={(e)=>setuserdetails({...userdetails,confirmPassword:e.target.value})} type="text" placeholder='Confirm password' className='p-2 w-full bg-white border  border-blue-500 rounded ' />}
    </div>

     <div className='md:mb-3 mb-1 px-3'>
      <textarea  value={userdetails.bio} onChange={(e)=>setuserdetails({...userdetails,bio:e.target.value})}  type="text" rows={'md:5'} placeholder='Bio' className='p-2 w-full bg-white border border-blue-500 rounded ' />
    </div>
    <div className='flex justify-end md:my-5 my-1'>

       <button type='button' onClick={handleReset} className='hover:bg-amber-700 hover:text-white px-4 py-3 rounded border border-amber-700 text-amber-700 bg-white'>Reset</button>

       <button type='button' onClick={handleSubmit}  className=' ms-4 me-3 hover:bg-blue-500 hover:text-white px-4 py-3 rounded border border-blue-700 text-blue-700 bg-white'>Update</button>
    </div>


 
    </div>

    

   
  </div>}
    
    
    
    
    <ToastContainer position='top-center' theme='colored' autoClose={2000}/>
 
    
    </>
  )
}

export default Editprofile