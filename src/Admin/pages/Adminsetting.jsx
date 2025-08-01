import React, { useContext, useEffect, useState } from 'react'
import Footer from '../../components/Footer'
import Adminheader from '../components/Adminheader'
import Adminsidebar from '../components/Adminsidebar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPen } from '@fortawesome/free-solid-svg-icons'
import { serverurl } from '../../../services/serverurl'
import { toast, ToastContainer } from 'react-toastify'
import { editProfileApi } from '../../../services/AllApis'
import { adminProfileUpdateStatusContext } from '../../context/Contextshare'

function Adminsetting() {


  const[token,setToken]=useState("")

  const[existingProfile,setExistingProfile]=useState("")
// console.log(existingProfile);


// state to make url
const[preview,setPreview]=useState("")


// state to place existing user datas from storage
const[adminDetails,setAdminDetails]=useState({
  username:"",
  password:"",
  confirmPassword:"",
  profile:""
})
console.log(adminDetails);

// fun to get upload profile pic
const handleUpload=(e)=>{
  setAdminDetails({...adminDetails,profile:e.target.files[0]})

  if(e.target.files[0]!=""){
    const url =URL.createObjectURL(e.target.files[0])
    setPreview(url)
  }
}
// console.log(preview);


// .......................................

// destructure context state  function with context name
const{ setadminProfileUpdateStatus} = useContext(adminProfileUpdateStatusContext)
// ...............................


// to rest
const handleReset=()=>{
 if(sessionStorage.getItem('token')){
    //  const tok = sessionStorage.getItem('token')
    //  setToken(tok)
     let user =JSON.parse(sessionStorage.getItem('existingUser'))
     setAdminDetails({username:user.username,password:user.password,confirmPassword:user.password})
     setExistingProfile(user.profile)

  }
  setPreview("")
}



// fun to edit -submit new data

const handleSubmit=async()=>{

  const{username,password,confirmPassword}=adminDetails

  if(!username|| !password || !confirmPassword){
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
 
         for(let key in adminDetails){

          if(key != 'confirmPassword')
          {
            reqBody.append(key , adminDetails[key])
          }
         }

         reqBody.append("bio","")

         const result = await editProfileApi(reqBody,reqHeader)
         console.log(result);

         if(result.status == 200){
          toast.success('updated successfully')
          sessionStorage.setItem("existingUser",JSON.stringify(result.data))
          setadminProfileUpdateStatus(result)
         }
         else{
          toast.error('something went wrong')
         }
         

       }
       else{

        const result = await editProfileApi({username , password , profile:existingProfile ,bio:""},reqHeader)
         console.log(result);

          if(result.status == 200){
          toast.success('updated successfully')
          sessionStorage.setItem("existingUser",JSON.stringify(result.data))
         setadminProfileUpdateStatus(result)

         }
         else{
          toast.error('something went wrong')
         }
       }
    }
  }
}



useEffect(()=>{

  if(sessionStorage.getItem('token')){
     const tok = sessionStorage.getItem('token')
     setToken(tok)
     let user =JSON.parse(sessionStorage.getItem('existingUser'))
     setAdminDetails({username:user.username,password:user.password,confirmPassword:user.password})
     setExistingProfile(user.profile)

  }
},[])


  return (
    <>
     <Adminheader/>

    <div className='md:grid grid-cols-[1fr_4fr]' >

      <div><Adminsidebar/></div>

      <div>
        <div className=' p-4'>
          <h1 className=' text-3xl text-center font-serif text-blue-500 underline font-semibold my-10'>SETTINGS</h1>

         <div className='md:grid grid-cols-2'>
            
            
   <div >
      <h1 className='text-center font-bold text-2xl text-blue-500'>EDIT YOUR PROFILE</h1>
      

      <form action="" className=' items-center mt-10   border border-blue-500  mx-10 mb-20 '>
          <div className='flex justify-center items-center my-5'>
              <label htmlFor="edituserprofile">

              <input  onChange={(e)=>handleUpload(e)} type="file" style={{display:'none'}} id='edituserprofile' />

               {existingProfile ==""?
               
               <img src={preview?preview:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE4rqGE_FnfsZicVN1KrbfIN4-NykCmGMgKQ&s" }alt="no image" style={{width:'150px',height:'150px',borderRadius:'50%'}} />

               :

               <img src={preview?preview:`${serverurl}/imageupload/${existingProfile}`} style={{width:'150px',height:'150px',borderRadius:'50%'}} />}


               <div style={{marginLeft:'90px',marginTop:'-40px'}}><FontAwesomeIcon icon={faPen} className='px-4 rounded-xl py-4 bg-blue-400 text-white'/></div>

                    </label>

                  </div>

       <div className='flex justify-center items-center mt-10 md:px-10 pb-8 flex-col px-5'>

          <input value={adminDetails.username} onChange={(e)=>setAdminDetails({...adminDetails,username:e.target.value})}  className='border rounded-3xl px-4 py-3 border-blue-500 w-full   md:mx-20' type="text" placeholder='Username' />

          <input  value={adminDetails.password} onChange={(e)=>setAdminDetails({...adminDetails,password:e.target.value})}  className='mt-3 border rounded-3xl px-4 py-3 border-blue-500 w-full md:mx-20' type="text" placeholder='Password' />

          <input value={adminDetails.confirmPassword} onChange={(e)=>setAdminDetails({...adminDetails,confirmPassword:e.target.value})} className='mt-3 border rounded-3xl px-4 py-3 border-blue-500 w-full md:mx-20' name="" placeholder='Confirm password' id=""></input>
       </div>

        <button type='button' onClick={handleSubmit} className='md:ms-50 ms-20 mb-5 rounded-4xl bg-blue-500 hover:bg-blue-600 px-4 py-3 text-white'>Submit</button>

         <button type='button' onClick={handleReset}  className='ms-3 bg-amber-600 rounded-4xl hover:bg-amber-700 px-4 py-3 text-white'>Resst</button>
       

      </form>
     </div>


            <div className='p-5 mt-10'>
              <ul className='text-justify'>
                <li >→→Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
                <li>.→→ Aperiam beatae totam quos, est illum at, nam libero neque nihil perspiciatis praesentium in voluptas. Ducimus repellat sed, quis aut amet modi! Lorem ipsum dolor sit amet consectetur adipisicing elit</li>
                <li>.→→ Aperiam beatae totam quos, est illum at, nam libero neque nihil perspiciatis praesentium in voluptas. Ducimus repellat sed, quis aut amet modi! Lorem ipsum dolor sit amet consectetur adipisicing elit</li>
                <li>.→→ Aperiam beatae totam quos, est illum at, nam libero neque nihil perspiciatis praesentium in voluptas. Ducimus repellat sed, quis aut amet modi! Lorem ipsum dolor sit amet consectetur adipisicing elit</li>

                <li>→→Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>

                <li>→→Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>

                <li>→→Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
                <li>.→→ Aperiam beatae totam quos, est illum at, nam libero neque nihil perspiciatis praesentium in voluptas. Ducimus repellat sed, quis aut amet modi! Lorem ipsum dolor sit amet consectetur adipisicing elit</li>
                <li>.→→ Aperiam beatae totam quos, est illum at, nam libero neque nihil perspiciatis praesentium in voluptas. Ducimus repellat sed, quis aut amet modi! Lorem ipsum dolor sit amet consectetur adipisicing elit</li>
                <li>.→→ Aperiam beatae totam quos, est illum at, nam libero neque nihil perspiciatis praesentium in voluptas. Ducimus repellat sed, quis aut amet modi! Lorem ipsum dolor sit amet consectetur adipisicing elit</li>

              </ul>

            </div>

          

            

         </div>


        </div>
      </div>

    </div>
    
  <ToastContainer position='top-center' theme='colored' autoClose={2000}/>
    
    
    <Footer/>
    </>
  )
}

export default Adminsetting