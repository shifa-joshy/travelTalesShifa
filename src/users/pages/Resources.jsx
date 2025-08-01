import React, { useEffect, useState } from 'react'
import Userheader from '../components/Userheader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBus, faCar, faCartFlatbed, faEarthAmericas, faGlobe, faHospitalUser, faHotel, faPlane, faStar, faTrain } from '@fortawesome/free-solid-svg-icons'
import { getAllEventApi } from '../../../services/AllApis'

function Resources() {
  // state for tap optins
  const[guides,setGuides]=useState(true)
   const[review,setReview]=useState(false)
   const[news,setNews]=useState(false)

// state to add  evets
const[events ,setevents]=useState([])



// fun to get events

const getAllEvents =async()=>{
  const result= await getAllEventApi()
  // console.log(result);
  setevents(result.data)
 
  
}


useEffect(()=>{
   if(news == true){
      getAllEvents()
   }

},[news])


  return (
    <>
    <Userheader/>
     
      <div className='md:grid gird-cols-[1fr_4fr_1fr]  my-5'>
      <div></div>

      <div className=' p-5'>

        <p className='text-center text-xl text-blue-500'>Discover the Best Travel</p>

        <h1 className='mt-3 text-center md:text-6xl text-5xl font-serif '>RESOURCES</h1>
        <p className='text-center mt-2 text-amber-500 text-xl'>Traveler's Resources: A place where we explore all things travel from photography to stories of living the nomadic life, and more.</p>

        <p  className='text-justify md:text-center mt-4 md:mt-2 p-3 md:px-20 '>Planning a trip can be exciting—but also a bit overwhelming. That’s we I’ve put together this resource page to help make your travel planning easier, smarter, and stress-free. Here you'll find my top recommended tools, travel gear, booking platforms, and destination guides—all in one convenient places, It also includes real user reviews and feedback from fellow travelers who’ve used these resources and shared their experiences on the site. Whether you’re a first-time traveler or a seasoned explorer, you’ll find trusted insights to guide your journey.</p>

      </div>

      <div></div>
    </div>

 {/* tap options */}
    
    <div className='md:grid grid-cols-[1fr_5fr]'>
  {/* tap head */}

      <div className='mx-5 my-5'>

       <div onClick={()=>{setGuides(true); setReview(false);setNews(false) }}  className={guides?'px-10 py-5 text-3xl text-white bg-blue-500 rounded-3xl font-bold font-serif text-center ' :' px-10 py-5 text-3xl text-blue-500 font-bold font-serif text-center border rounded-3xl border-blue-600'}>Guidance</div>

       <div  onClick={()=>{setGuides(false); setReview(true);setNews(false) }}  className={review?'px-10 py-5 mt-3 text-3xl text-white bg-blue-500 rounded-3xl font-bold font-serif text-center ' :  'mt-2 px-10 py-5 text-3xl text-blue-500 font-bold font-serif text-center border rounded-3xl border-blue-600'}>Reviews</div>

       <div  onClick={()=>{setGuides(false); setReview(false);setNews(true) }}  className={news?'px-10 py-5 mt-3 text-3xl text-white bg-blue-500 rounded-3xl font-bold font-serif text-center ' :  'mt-2 px-10 py-5 text-3xl text-blue-500 font-bold font-serif text-center border rounded-3xl border-blue-600'}>Announcements</div>

 </div>

{/* tap body */}

      <div>
{/* guides */}

         {guides &&
         
         <div className=' mt-5 md:me-15 mx-3  border rounded border-blue-500 mb-10'>
          <h1 className='my-5 text-center font-semibold font-serif text-blue-500 text-2xl underline'>PLAN A TRIP</h1>



          <div className='md:grid grid-cols-3 mb-10 '>

               <div className=' border border rounded border-blue-500 mx-5 py-4 px-5 hover:bg-blue-100'>
              <div className='flex'>
                 <FontAwesomeIcon className='fa-3x  text-blue-500' icon={faEarthAmericas} />
                 <p className='ms-5 text-blue-600 font-semibold text-xl mt-2'>Best Travel Packages</p>
              </div>
                 <p className='ms-20 text-gray-500 hover:underline'>via Online websites</p>
            
             </div>

              <div className='mt-5 md:mt-0 border border rounded border-blue-500 mx-5 py-4 px-5 hover:bg-blue-100'>
              <div className='flex'>
                 <FontAwesomeIcon className='fa-3x  text-blue-500' icon={faPlane} />
                 <p className='ms-5 text-blue-600 font-semibold text-xl mt-2'>Find Cheap Flights</p>
              </div>
                 <p className='ms-20 text-gray-500 hover:underline'>via Skyscanner</p>
            
             </div>

              <div className='mt-5 md:mt-0 border border rounded border-blue-500 mx-5 py-4 px-5 hover:bg-blue-100'>
              <div className='flex'>
                 <FontAwesomeIcon className='fa-3x  text-blue-500' icon={faHotel} />
                 <p className='ms-5 text-blue-600 font-semibold text-xl mt-2'>Find Hotels</p>
              </div>
                 <p className='ms-20 text-gray-500 hover:underline'>via Booking.com</p>
            
             </div>
             
              <div className=' mt-5 border border rounded border-blue-500 mx-5 py-4 px-5 hover:bg-blue-100'>
              <div className='flex'>
                 <FontAwesomeIcon className='fa-3x  text-blue-500' icon={faBus} />
                 <p className='ms-5 text-blue-600 font-semibold text-xl mt-2'>Find Buses</p>
              </div>
                 <p className='ms-20 text-gray-500 hover:underline'>via Busbud.com</p>
            
             </div>
             
              <div className='mt-5 border border rounded border-blue-500 mx-5 py-4 px-5 hover:bg-blue-100'>
              <div className='flex'>
                 <FontAwesomeIcon className='fa-3x  text-blue-500' icon={faTrain} />
                 <p className='ms-5 text-blue-600 font-semibold text-xl mt-2'>Find Trains</p>
              </div>
                 <p className='ms-20 text-gray-500 hover:underline'>via Omino</p>
            
             </div>
             
              <div className='mt-5 border border rounded border-blue-500 mx-5 py-4 px-5 hover:bg-blue-100'>
              <div className='flex'>
                 <FontAwesomeIcon className='fa-3x  text-blue-500' icon={faCar} />
                 <p className='ms-5 text-blue-600 font-semibold text-xl mt-2'> Rent a Car</p>
              </div>
                 <p className='ms-20 text-gray-500 hover:underline'>via DiscoverCars</p>
            
             </div>

             <div className='mt-5 border border rounded border-blue-500 mx-5 py-4 px-5 hover:bg-blue-100'>
              <div className='flex'>
                 <FontAwesomeIcon className='fa-3x  text-blue-500' icon={faHospitalUser} />
                 <p className='ms-5 text-blue-600 font-semibold text-xl mt-2'> Find Trvel Insurance</p>
              </div>
                 <p className='ms-20 text-gray-500 hover:underline'>via Heymondo</p>
            
             </div>
             <div className='mt-5 border border rounded border-blue-500 mx-5 py-4 px-5 hover:bg-blue-100'>
              <div className='flex'>
                 <FontAwesomeIcon className='fa-3x  text-blue-500' icon={faCartFlatbed} />
                 <p className='ms-5 text-blue-600 font-semibold text-xl mt-2'> Find Things to Do</p>
              </div>
                 <p className='ms-20 text-gray-500 hover:underline'>via TravelCkecklist</p>
            
             </div>
             <div className='mt-5 border border rounded border-blue-500 mx-5 py-4 px-5 hover:bg-blue-100'>
              <div className='flex'>
                 <FontAwesomeIcon className='fa-3x  text-blue-500' icon={faGlobe} />
                 <p className='ms-5 text-blue-600 font-semibold text-xl mt-2'> find Sim Cards</p>
              </div>
                 <p className='ms-20 text-gray-500 hover:underline'>via Airalo</p>
            
             </div>



          </div>

          <p className='text-center text-red-900'>Disclosure: Links here may be affiliate links and may take you to another page.</p>
          
             
   </div>}



{/* reviews */}

         {review &&<div>

            <h1 className='my-5 text-center font-semibold font-serif text-blue-500 text-2xl underline'>WALL OF LOVE</h1>
       <h3 className='text-center text-xl'> Latest Reviews from Users</h3>
       <div className='flex justify-center mt-3'>
       <FontAwesomeIcon className='fa-2x text-amber-500' icon={faStar}/>
       <FontAwesomeIcon className='fa-2x text-amber-500' icon={faStar}/>
       <FontAwesomeIcon className='fa-2x text-amber-500' icon={faStar}/>
       <FontAwesomeIcon className='fa-2x text-amber-500' icon={faStar}/>
       <FontAwesomeIcon className='fa-2x text-amber-200' icon={faStar}/>
       <p className='mt-1 ms-2'>4.0 Rating overall..</p>

       </div>


       <div className='md:grid grid-cols-3 mt-20 mb-20'>

        <div className='shadow-xl  mx-5 '>
          <div className='flex'>
            <div className='ms-10 mt-3 bg-blue-200 flex justify-center pt-2 text-2xl font-bold' style={{width:"50px",height:"50px",borderRadius:'50%'}}>T</div>
            <p className='mt-5 ms-3 text-xl font-serif'>Teresa Martin</p>
            
          </div>
          <p className='text-justify mt-3 mb-5  mx-10'>"Lorem ipsum dolor sit amet consectetur adipisicing elit. At cum sunt minus sapiente nam consectetur error autem suscipit cupiditate iusto temporibus perspiciatis dicta blanditiis sed consequuntur, cumque corrupti eveniet voluptatibus!"</p>
        </div>

         <div className='shadow-xl mx-5  '>
          <div className='flex'>
            <div className='ms-10 mt-3 bg-blue-200 flex justify-center pt-2 text-2xl font-bold' style={{width:"50px",height:"50px",borderRadius:'50%'}}>J</div>
            <p className='mt-5 ms-3 text-xl font-serif'>Joshy Joseph</p>
            
          </div>
          <p className='text-justify mt-3 mb-5  mx-10'>"Lorem ipsum dolor sit amet consectetur adipisicing elit. At cum sunt minus sapiente nam consectetur error autem suscipit cupiditate iusto temporibus perspiciatis dicta blanditiis sed consequuntur, cumque corrupti eveniet voluptatibus!"</p>
        </div>

         <div className='shadow-xl  mx-5  '>
          <div className='flex'>
            <div className='ms-10 mt-3 bg-blue-200 flex justify-center pt-2 text-2xl font-bold' style={{width:"50px",height:"50px",borderRadius:'50%'}}>S</div>
            <p className='mt-5 ms-3 text-xl font-serif'>Shifa Joshy</p>
            
          </div>
          <p className='text-justify mt-3 mb-5  mx-10'>"Lorem ipsum dolor sit amet consectetur adipisicing elit. At cum sunt minus sapiente nam consectetur error autem suscipit cupiditate iusto temporibus perspiciatis dicta blanditiis sed consequuntur, cumque corrupti eveniet voluptatibus!"</p>
        </div>

       

       </div>


     <hr />

     <div className='mt-20'>
      <h1 className='text-center font-bold text-2xl text-blue-500'>ADD YOURS FEEDBACKS</h1>

      <form action="" className=' items-center mt-10   border border-blue-500 md:mx-70 mx-10 mb-20 '>

       <div className='flex justify-center items-center mt-10 md:px-10 pb-8 flex-col px-5'>

          <input className='border rounded-3xl px-4 py-3 border-blue-500 w-full   md:mx-20' type="text" placeholder='Enter Name' />

          <input className='mt-3 border rounded-3xl px-4 py-3 border-blue-500 w-full md:mx-20' type="text" placeholder='Enter Mailid' />

          <textarea className='mt-3 border rounded-3xl px-4 py-3 border-blue-500 w-full md:mx-20' name="" placeholder='reviews' id=""></textarea>
       </div>

        <button className='md:ms-50 ms-20 mb-5 rounded-4xl bg-blue-500 hover:bg-blue-600 px-4 py-3 text-white'>Submit</button>

         <button className='ms-3 bg-amber-600 rounded-4xl hover:bg-amber-700 px-4 py-3 text-white'>Resst</button>
       

      </form>
     </div>
          
          
          
          
          
        </div>}

 {/*announcements  */}

       {news && <div>

         <div className=' mt-5 md:me-15 mx-3  border rounded border-blue-500 mb-10'>
          <h1 className='my-5 text-center font-semibold font-serif text-blue-500 text-2xl underline'>UPCOMING EVENTS</h1>
             
             <div className='md:grid grid-cols-3 p-3'>

               
                  {events?.length>0?
                  events?.map((item)=>(  
                  <div className='border mx-3 my-3  rounded border-blue-500 flex justify-center items-center flex-col'>
                     <h1 className='text-2xl font-serif text-amber-900 my-3'>{item?.title.slice(0,25)}</h1>
                     <img className='rounded-3xl 'style={{height:"200px",width:"300px"}}  src={item?.image} alt="" />
                     <p className='mt-2 font-semibold'>DATE : {item?.date}</p>
                     <p>VENUE : {item?.place}</p>
                     <p className='text-amber-600'>To Register : contact-{item?.phone}</p>
                     <button className='underline text-blue-600 mb-2'>view details</button>
               

               </div>  ))
               
            :
               <p>Loading!....</p>
            }

                  
              

             </div>

         </div>
         
         
         </div>}






      </div>

    </div>
    
    <Footer/>
    </>
  )
}

export default Resources