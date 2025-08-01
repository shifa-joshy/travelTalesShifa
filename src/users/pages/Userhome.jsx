import React, { useEffect, useState } from 'react'
import Footer from '../../components/Footer'
import Userheader from '../components/Userheader'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { height } from '@fortawesome/free-brands-svg-icons/fa42Group'
import { Link } from 'react-router-dom'
import { homeBlogApi } from '../../../services/AllApis'



function Userhome() {

// state to add blog details
  const[allHomeBlog, setAllHomeBlog]=useState([])

console.log(allHomeBlog);



// fun to call api to get blogs

const getAllHomeBlog =async()=>{
  const result =await homeBlogApi()
  setAllHomeBlog(result.data)
}


useEffect(()=>{
  getAllHomeBlog()
},[])



  return (

    <>
    <Userheader/>
    
    
    
    {/* body */}


    <div id='landingpage' className='flex  justify-center ' >
    <div className='md:grid grid-cols-2'>
    
      <div className='text-white md:mt-50 '>

        <h1 className='md:text-7xl text-4xl mt-28 md:mt-15  font-bold font-serif'>Welcome All</h1>
        <p className=' md:text-3xl  mt-3'>Take only memories,Leave only Footprints!!</p>
         
         <div className='flex mt-5 w-full mb-25'>
          <input type="text" placeholder='Search' className='py-3 px-6 bg-transparent border border-white rounded-3xl placeholder:text-blue-200  text-black' />
          <FontAwesomeIcon icon={faMagnifyingGlass} className='text-white text-xl' style={{marginLeft:'-53px',marginTop:'13px'}}/>
         </div>

        </div>
    </div>

</div>
   <div className='flex justify-end md:me-35 mt-70 md:mt-0 bg-blue-200 md:bg-transparent px-10 md:px-0 py-10 md:py-0  '>
          <img  style={{height:"500px",width:"400px",marginTop:"-350px",borderRadius:'50%'}} src="https://thumbs.dreamstime.com/b/couple-man-woman-travel-together-hiking-norway-mountains-family-holding-hands-outdoor-enjoying-landscape-men-women-active-350524099.jpg" alt="no image" />
         </div>


         {/* about */}

           <div className='md:grid grid-cols-2 mt-20'>

            <div className='md:ms-30 px-10 md:px-0   md:mt-0 mt-10'>

          <img className='rounded-xl py-10 md:py-0' style={{height:'500px',width:'350px'}} src="https://i.pinimg.com/474x/9b/79/15/9b79154d6fa7481c9f55a11f8b3b4929.jpg" alt=" no image" />

          <img className='rounded-xl md:ms-59 ms-13 px-10 md:px-0  py-10 md:py-0' style={{height:'400px',width:'350px',marginTop:"-220px"}} src="https://i2-prod.irishmirror.ie/incoming/article6755051.ece/ALTERNATES/s615/Julian-Ghahreman-Rad-Austria-Entry-Nature-and-Wildlife-Open-2016-Sony-World-Photography-Awards.jpg" alt=" no image" />

         </div>
 
         <div>
          <h1 className='text-center text-2xl text-blue-500 font-bold  font-serif mt-10 md:mt-0'>TRAVEL WORLD</h1>
          <h2 className='text-center'>Capitivates with every words</h2>
          <h1 className='text-center text-2xl px-5 text-amber-800 mt-5'>"The world is a book and those who do not travel read only one page"- Saint Augustine </h1>
          <p className='text-justify mt-10 md:px-16 px-5 text-xl text-blue-900'>Travel broadens one's perspective and understanding of the world, much like reading provides knowledge and insights....</p>

          <p className='text-justify mt-5 md:px-16 px-5 '>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Neque repellat tempore exercitationem officia tenetur? Sint voluptatum culpa, velit accusamus provident autem eligendi debitis non neque placeat, consequatur dicta harum eos.</p>

          <p className='text-justify mt-5 md:px-16 px-5 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae a quidem, temporibus corrupti deserunt dolorum, voluptatum consequatur sapiente unde obcaecati distinctio mollitia blanditiis ex qui amet voluptas, perferendis odio laborum! Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vero accusantium nemo est necessitatibus dignissimos provident. Distinctio nemo consequatur aspernatur accusantium id ipsam, blanditiis, voluptatem ex aperiam maiores repudiandae magnam aut!</p>
         </div>

         

      </div>

      
 {/* subscription */}

         <div id='sub' className='mt-20 pb-12 w-full text-center text-gray-800'>
          <h1 className='font-serif pt-10 text-4xl'>Subscribe!</h1>
          <p className='mt-5'>Become an insider and receieve new posts in your inbox</p>
          <div className='flex justify-center mt-10 pb-10'>
            <input className='bg-white px-3 py-2 rounded-xl md:w-1/5 w-1/3' type="text" placeholder='Enter Name' />
            <input className='ms-3 bg-white px-3 py-2 md:w-1/5 w-1/3 rounded-xl' type="text" placeholder='Email Address' />
            <button className='border rounded-xl bg-green-900 text-white ms-3 px-3 md:px-10 py-2 hover:bg-green-700' >JOIN</button>
          </div>
         </div>




      {/* latest posts */}

       <div  className='text-center mt-25'>
      <h1 id='pblogs' className='text-2xl font-semibold font-serif text-blue-500'>POPULAR BLOGS</h1>
      <h3 > Explore New Destinations...</h3>
    </div>

      <div className='md:grid grid-cols-4 mt-20 md:px-20 px-10'>

        {allHomeBlog?.length>0?
        
        allHomeBlog?.map((item,index)=>(  
        <div className='p-3 md:mx-3' key={index}>
            <div className='shadow-md p-3 hover:border border-emerald-900 rounded-2xl'>
               <img className='rounded-xl' src={item?.imageurlmain} alt="no image" style={{ height:'200px',width:'100%'}}   />
               <div className=' mt-3'>
                <h1 className='font-bold text-emerald-900 text-2xl '>{item?.title.slice(0,40)}...</h1>
                   <p className='text-xl font-serif text-black'>{item?.author}</p>
                   <p className='text-gray-600'>{item?.date}</p>
                  <Link to={`/viewblog/${item?._id}`}><button className='border px-3 py-3 font-serif mt-5 mb-5 bg-emerald-800 text-white rounded-xl hover:bg-emerald-600'>Read More..</button></Link>                  
              </div>

            </div>
          </div>  ))
          
            :
          
         <p>Loading.......</p>}

</div>

<div className='flex justify-center mt-15 mb-10'>
     <Link to={'/user-inbox'}> <button className='bg-emerald-800  text-white text-2xl px-5 py-3 rounded-xl hover:border hover:bg-emerald-800  hover:bg-white hover:text-emerald-800 '>Explore More</button></Link>
      </div>

    
    
    <Footer/>
    </>
  )
}

export default Userhome