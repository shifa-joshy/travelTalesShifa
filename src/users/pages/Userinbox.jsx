import React, { useEffect, useState } from 'react'
import Userheader from '../components/Userheader'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom'
import { allBlogsUserApi } from '../../../services/AllApis'

function Userinbox() {

// state to get  allblogs
 const[allblogs,setAllBlogs]=useState([])

 // state to accept search box value
const[searchkey,setSearchkey]=useState("")
  console.log(searchkey);

   // state to add allblogss-tempray array
  const[temparray,setTempArray]=useState([])

  


// fun to call api to get all blogs

  const getAllBlogs =async(searchkey)=>{

     const result =await allBlogsUserApi(searchkey)
    // console.log(result);
    setAllBlogs(result.data)
    setTempArray(result.data)
   
    
   }

//fun to filter books 

const filter=(data)=>{
  console.log(data);
  

  if(data == 'Others'){
    setAllBlogs(temparray)
  }
  else{
    setAllBlogs(temparray.filter((item)=>item.category?.toLowerCase() == data.toLowerCase() ))

  }


} 




useEffect(()=>{

    getAllBlogs(searchkey)

  },[searchkey])



  return (

    <>
    <Userheader/>

      <h1 className='text-center font-serif my-10 md:text-8xl text-4xl'>Travel Blogs</h1>

      {/* category */}
        
       <div className='mx-15 md:mx-0 md:flex justify-center'>


           <div className='border rounded-3xl border-blue-500 hover:bg-blue-100 px-4 py-4 mx-5 '>
            <input onClick={()=>filter('Kerala')} on type="radio" id='Philosophy' name='filter' />
            <label htmlFor="Philosophy" className='ms-3 text-blue-500'>Kerala</label>
         </div>

           <div className='border rounded-3xl border-blue-500 hover:bg-blue-100 px-4 py-4 mx-5 mt-1 md:mt-0'>
            <input onClick={()=>filter('India')} type="radio" id='Romance' name='filter' />
            <label htmlFor="Romance" className='ms-3 text-blue-500'>India</label>
         </div>

           <div className='border rounded-3xl border-blue-500 hover:bg-blue-100 px-4 py-4 mx-5 mt-1 md:mt-0'>
            <input onClick={()=>filter('Newsland')} type="radio" id='Mystery/Thriller'  name='filter'/>
            <label htmlFor="Mystery/Thriller" className='ms-3 text-blue-500'>Newsland</label>
         </div>

           <div className='border rounded-3xl border-blue-500 hover:bg-blue-100 px-4 py-4 mx-5 mt-1 md:mt-0'>
            <input onClick={()=>filter('Europe')} type="radio" id='Horro' name='filter' />
            <label htmlFor="Horro" className='ms-3 text-blue-500'>Eurpoe</label>
         </div>

           <div className='border rounded-3xl border-blue-500 hover:bg-blue-100 px-4 py-4 mx-5 mt-1 md:mt-0'>
            <input onClick={()=>filter('Italy')} type="radio" id='Auto/Biography' name='filter' />
            <label htmlFor="Auto/Biography" className='ms-3 text-blue-500'>Italy</label>
         </div>

          <div className='border rounded-3xl border-blue-500 hover:bg-blue-100 px-4 py-4 mx-5 mt-1 md:mt-0'>
            <input onClick={()=>filter('Germany')} type="radio" id='Self-Help' name='filter' />
            <label htmlFor="Self-Help" className='ms-3 text-blue-500'>Germany</label>
         </div>


          <div className='border rounded-3xl border-blue-500 hover:bg-blue-100 px-4 py-4 mx-5 mt-1 md:mt-0'>
            <input onClick={()=>filter('Others')} type="radio" id='Politics' name='filter' />
            <label htmlFor="Politics" className='ms-3 text-blue-500'>Others</label>
         </div>


      </div>



   {/* post */}
             

          <div id='post' className='hidden  md:flex ps-5 py-10 mt-20 '>

               <img className='rounded-xl mx-3 ms-10 images  ' style={{height:'200px',width:'150px'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXt0XZP7IhWS63t-0IDL0NVXTO0L97v_9VRw&s" alt=" no image" />

               <img className='rounded-xl mx-3 images ' style={{height:'200px',width:'150px'}} src="https://cdn.shopify.com/s/files/1/0076/3147/0662/files/Aesthetic_beach_photography.jpg?v=1659682781" alt=" no image" />
                <img className='rounded-xl mx-3 images ' style={{height:'200px',width:'150px'}} src="https://i.pinimg.com/236x/8b/b5/d3/8bb5d313c1aaa9036e18af81b5855dd8.jpg" alt=" no image" />
                 <img className='rounded-xl mx-3 images ' style={{height:'200px',width:'150px'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQscJX_OXb7JEwt_BjmluIYjaf6oJ-pklspug&s" alt=" no image" />
                  <img className='rounded-xl mx-3 images ' style={{height:'200px',width:'150px'}} src="https://i.pinimg.com/236x/fc/f7/e3/fcf7e3618b0023b5424fa9a7d9c94573.jpg" alt=" no image" />
                   <img className='rounded-xl mx-3 images ' style={{height:'200px',width:'150px'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSkjvVDrQ1WOF6-pXSXHOyLUMhVO99KP67jg&s" alt=" no image" />
                    <img className='rounded-xl mx-3 images ' style={{height:'200px',width:'150px'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3skALwNPcKbPWx-8AHCTmADmHxoHA2sLnNhSJYzqbIPvXZMxkGXr12ZBhv_2clD4VQtw&usqp=CAU" alt=" no image" />
                     <img className='rounded-xl mx-3 images ' style={{height:'200px',width:'150px'}} src="https://i.pinimg.com/originals/ed/30/0e/ed300eb4af53d767f8ea934a572aec9a.jpg" alt=" no image" />
                     
                       
            
          </div>


       <div className='md:grid grid-cols-3 mb-10 md:px-5 px-10 mt-19'>
        <div></div>

        <div className='flex'>
          <input onChange={(e)=>setSearchkey(e.target.value)} type="text" placeholder='search by author' className='w-full bg-white palceholde:text-gray-500 shadow-md p-2 border border-blue-500 rounded-3xl' />
          <button className='bg-blue-400 text-white rounded-3xl hover:bg-blue-500 shadoe-md w-1/2'>Search</button> 

        </div>

        <div></div>
       </div>

       {/* blogs */}

      {allblogs?.length>0? <div className='md:grid grid-cols-4 mt-20 mb-10 md:px-20 px-10'>
      
               {allblogs.map((item,index)=>( 
                  <div className='p-3 md:mx-3' key={index}>
                   <div className='shadow-md p-3 hover:border border-emerald-900 rounded-2xl'>
                      <img className='rounded-xl' src={item?.imageurlmain} alt="no image" style={{ height:'200px',width:'100%'}}   />
                      <div className=' mt-3'>
                       <h1 className='font-bold text-emerald-900 text-2xl '>{item?.title.slice(0,40)}...</h1>
                          <p className='text-xl font-serif text-green-900'>{item?.author}</p>
                          <p className='text-gray-600'>{item?.date}</p>
                          <Link to={`/viewblog/${item?._id}`}><button className='border px-3 py-3 font-serif mt-5 mb-5 bg-emerald-800 text-white rounded-xl hover:bg-emerald-600'>Read More..</button></Link>
                         
                     </div>
       
                   </div>
                 </div> ))}
       
                 
        </div>  

           :

         <div className='flex justify-center px-10'> 
           <img src="https://assets-v2.lottiefiles.com/a/051bbc5e-1178-11ee-8597-4717795896d7/oMojybDy7p.gif" alt="" />
           
      </div> }   
         

    
    
    
    
    <Footer/>
    </>
  )
}

export default Userinbox