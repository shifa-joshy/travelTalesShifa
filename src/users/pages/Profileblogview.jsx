import { faBackward } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { viewBlogApi } from '../../../services/AllApis'
import { serverurl } from '../../../services/serverurl'

function Profileblogview() {

  
    // state for  blog
    const[blog,setBlog]=useState({})
  
  
  // to get path id
  const{id}=useParams()
  

  // fun to get blog dta
  const getViewBlog =async(id)=>{
    const result = await viewBlogApi(id)
  setBlog(result.data)  
  
  }
  
  useEffect(()=>{
    getViewBlog(id)
  
  },[])
  return (
    <>
     <div className='shadow-xl border rounded-xl border-blue-500 md:p-10 m-10 '>
         
           <div className='md:grid grid-cols-[2fr_3fr] p-3'>
    
            <div>
              <img  src={blog.imageurlmain} alt="no image" />
    
             <div className='flex  mt-3'>
                <img className='hidden md:flex rounded-xl' style={{width:"200px",height:"250px"}} src={blog.imageurlsecond} alt=" no image" />
                <img className='md:ms-3 rounded-lg' style={{width:"320px",height:"250px"}} src={blog.imageurlthird} alt="no image" />
             </div>
    
            </div>
    
            <div className=' md:px-10 text-center '>
    
              <p className='font-semibold font-serif md:text-4xl text-2xl mt-5 md:mt-0 '> {blog.title}</p>
    
              <p className='mt-3 text-blue-600'>-{blog.author}</p>
    
              
    {/* intro */}
    
              <p className='mt-10 text-justify md:mx-5 mx-3 text-blue-500'>"{blog.introduction}"</p>
    
          {/* body */}
    
              <p className='mt-2 text-justify md:mx-5 mx-3'>{blog.mbody}.</p>
    
            </div>
           
    
          </div>
    
          {/*body2  */}
          <p className='mt-2 mb-2 text-justify md:mx-5 mx-3'>{blog.sbody}</p>
    
          <hr className='text-blue-500' />
    
          <div className='md:flex mt-5'>
        {/*conclusion  */}
    
            <p className='mt-2 text-justify md:mx-5 mx-3'>{blog.conclusion}</p>
    
    
    
           { blog.uploadimage?.map((item)=>(   <img className='px-3 py-3' style={{height:'300px',width:'300px'}} src={`${serverurl}/imageupload/${item.filename}`} alt=" no images" />)) }
      
          
          </div>
    
          <p className='mt-6 font-serif text-pink-900 text-2xl text-center md:mx-5 mx-3'>{blog.cline}</p>
    
          
           <div className='  mt-15 mb-10 md:mb-0'>
             <Link to={'/profile'}><button className='bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded '><FontAwesomeIcon icon={faBackward} className='me-2 fa-xl'/>Back</button></Link>
      
           </div>
    
    
    
        </div>
   
    </>
  )
}

export default Profileblogview