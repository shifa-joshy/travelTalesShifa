import React, { useEffect, useState } from 'react'
import Footer from '../../components/Footer'
import Adminheader from '../components/Adminheader'
import Adminsidebar from '../components/Adminsidebar'
import { Link } from 'react-router-dom'
import { allBlogApi, deleteBlogApi } from '../../../services/AllApis'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { toast, ToastContainer } from 'react-toastify'

function Adminblogs() {


//  state to access books
const[allBlogs,setAllBlogs]=useState([])
// console.log(allBlogs); 

 // state to delter status
    const[deleteStatus,setDeleteStatus]=useState({})




//  fun to get all books

const getAllBlogs =async()=>{
    const result = await allBlogApi()
    // console.log(result);
    setAllBlogs(result.data)
    
  }


 // fun to delete blog
   const deleteBlog =async(id)=>{
     const result =await deleteBlogApi(id)
      console.log(result);
 
   if(result.status ==200){
      setDeleteStatus(result)
      toast.success('blog deleted')
   }
 
   } 


  useEffect(()=>{
    getAllBlogs()
  },[deleteStatus])




  return (
    <>
    
     <Adminheader/>

    <div className='md:grid grid-cols-[1fr_4fr]' >

      <div><Adminsidebar/></div>

      <div>
        
       {/* blogs */}
         <h1 className='text-center font-serif font-bold text-blue-500 text-3xl underline mt-10 pt-10'>ALL BLOGS</h1>

       <div className='md:grid grid-cols-3 mt-20 mb-10 px-10'>
       
               {allBlogs?.length>0?
               allBlogs?.map((item,index)=>( 
               <div className='p-3 ' key={index}>
                   <div className='shadow-md p-3 hover:border border-emerald-900 rounded-2xl'>
                      <img className='rounded-xl' src={item?.imageurlmain} alt="no image" style={{ height:'200px',width:'100%'}}   />
                      <div className=' mt-3'>
                       <h1 className='font-bold text-emerald-900 text-2xl '>{item?.title.slice(0,40)}</h1>
                          <p className='text-xl font-serif text-green-900'>{item?.author}</p>
                          <p className='text-gray-600'>{item?.date}</p>
                          <Link to={`/admin-viewblog/${item?._id}`}><button className='border px-4 py-2 font-serif mt-5 mb-5 bg-emerald-800 text-white rounded-xl hover:bg-emerald-600'>Read</button></Link>

                          <button type='button' onClick={()=>deleteBlog(item._id)} className='bg-red-700 px-4 py-1 rounded-3xl text-white text-3xl  hover:bg-red-900 ms-4   md:ms-40'><FontAwesomeIcon icon={faXmark}/></button>
                         
                     </div>
       
                   </div>
                 </div>  )) 
                    
                    :

                 <p>Loading!....</p>}
        </div>

      </div>

    </div>
    
           <ToastContainer position='top-center' theme='colored' autoClose={2000}/>

    <Footer/>
    
    </>
  )
}

export default Adminblogs