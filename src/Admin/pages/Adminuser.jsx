import React, { useEffect, useState } from 'react'
import Footer from '../../components/Footer'
import Adminheader from '../components/Adminheader'
import Adminsidebar from '../components/Adminsidebar'
import { deleteUserApi, getAllUserApi } from '../../../services/AllApis'
import { toast, ToastContainer } from 'react-toastify'
import { serverurl } from '../../../services/serverurl'

function Adminuser() {

   // state to get users
const[allUsers,setAllUsers]=useState([])
 // state to delter status
    const[deleteStatus,setDeleteStatus]=useState({})



 // fun to get users list

  const getAllUser =async()=>{
    const result =await getAllUserApi()
    // console.log(result);
    setAllUsers(result.data)

    
  }

  // fun to delete blog
     const deleteUser =async(id)=>{
       const result =await deleteUserApi(id)
        console.log(result);
   
     if(result.status ==200){
        setDeleteStatus(result)
        toast.success('blocked successfully')
     }
   
     } 


 useEffect(()=>{
    getAllUser()
  },[deleteStatus])

  return (
    <>
    
     <Adminheader/>

    <div className='md:grid grid-cols-[1fr_4fr]' >

      <div><Adminsidebar/></div>

      <div className=' mt-10 md:me-15 mx-10  border rounded border-blue-500 mb-10'>
          <h1 className='my-5 text-center font-semibold font-serif text-blue-500 text-2xl underline pb-10'>ALL USERS</h1>


        
           {allUsers?.length>0?
           allUsers?.map((item,index)=>( 
                <div className='mx-5 my-3 border border-blue-500 rounded-xl  bg-gray-100 rounded ' key={index}>
                   <div className='md:grid grid-cols-5 mt-3 '>
                     <div className='md:ps-10 ps-25' >
                           <img src={item.profile==""?  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE4rqGE_FnfsZicVN1KrbfIN4-NykCmGMgKQ&s" :`${serverurl}/imageupload/${item.profile}`} alt="no image" style={{width:'60px',height:'60px',borderRadius:'50%'}} />
      
                      </div>
                         <p className='text-red-700 ps-10 md:ps-0 pt-5 underline'>{item?._id}</p>


                      <div className='mt-4 md:mt-0 px-10 md:px-0'  >

                          <h1 className=' text-3xl bg-blue-100 text-blue-700 font-serif rounded px-4 py-1 hover:underline'>{item?.username}</h1>
                          <p className='bg-blue-100 px-4 mb-2 rounded'>{item?.email}</p>
                        
                      </div>
                        <div className='text-4xl mt-3 ms-20'>→→→</div>


                    <button type='button' onClick={()=>deleteUser(item._id)} className='rounded-3xl ms-25 md:ms-0 px-2 md:px-0 py-1 bg-red-600  hover:bg-red-900 mx-12 my-3 text-white text-2xl font-serif '>Block</button>


                   </div>
    
            
            </div>  ))

            :
          
          <p>Loading!.......</p>}
            
              


      </div>

    </div>
    
    
    
    <ToastContainer position='top-center' theme='colored' autoClose={2000}/>

    <Footer/>
    
    </>
  )
}

export default Adminuser