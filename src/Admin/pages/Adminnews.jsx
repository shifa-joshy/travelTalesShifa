import React, { useEffect, useState } from 'react'
import Footer from '../../components/Footer'
import Adminheader from '../components/Adminheader'
import Adminsidebar from '../components/Adminsidebar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { addEventApi, deleteEventApi, getAllEventApi } from '../../../services/AllApis'
import { toast, ToastContainer } from 'react-toastify'

function Adminnews() {


    // state to accept job details

  const [eventDetails,seteventDetails] =useState({
    title:"",
    image:"",
    date:"",
    place:"",
    phone:""
 })
 console.log(eventDetails);

 // state to add evet without refresh
const[eventStatus ,seteventstatus]=useState([])

// state to add  evets
const[events ,setevents]=useState([])

// state to delete job without refresh

const[evetDeleteStatus ,seteventDeleteStatus]=useState([])

 // reset fun

const handleReset =()=>{
  seteventDetails({
    title:"",
    image:"",
    date:"",
    place:"",
    phone:""
  })
}

// FUN TO ADD JOB.........
const handleAdd =async()=>{

  const{title,image,date,place,phone}=eventDetails

  if(!title || !image || !date || !place || !phone){
      toast.info("please fill form completely")
  }
  else{
    const result =await addEventApi(eventDetails)
    console.log(result);
    if(result.status ==200){ 
       toast.success('New event added ')
        seteventstatus(result)
       handleReset()
    }
    else if(result.status ==401){
       toast.warning('event already exist')
       handleReset()
    
    }
    else{
       toast.success('something went wrong')
      handleReset()
    
    }
  }

}

// fun to get events

const getAllEvents =async()=>{
  const result= await getAllEventApi()
  // console.log(result);
  setevents(result.data)
 
  
}

// fun to remove job

const deleteEvent = async(id)=>{
  const result = await deleteEventApi(id)
    console.log(result);
  if(result.status ==200){
      seteventDeleteStatus(result)

  }
  else{
    toast.error('something went wrong')
  }

  
}




useEffect(()=>{
 
   getAllEvents()
  
},[eventStatus,evetDeleteStatus])




  return (
    <>
     <Adminheader/>

    <div className='md:grid grid-cols-[1fr_4fr]' >

      <div><Adminsidebar/></div>

      <div className='p-5'>
        
        <h1 className='mt-3 text-center md:text-6xl text-5xl font-serif '>EVENTS</h1>

        <p  className='text-justify md:text-center mt-4 md:mt-2 p-3 md:px-20 '> 
         To plan and schedule outlining the flow of activities, performances, sessions, and speakers at an event. It serves as a roadmap for both organizers and attendees, providing essential information such as timing, venue layout, featured guests, and objectives.itoffers numerous benefits that enhance both the planning and experience of an event. It provides a clear and organized schedule, helping organizers ensure that each activity runs smoothly and on time. For attendees, it offers a convenient guide to the event, allowing them to plan their participation and navigate the venue with ease..</p>

{/* schedule */}

   <div className='mt-10'>
      <h1 className='text-center font-bold text-2xl text-blue-500'>SCHEDULE AN EVENT</h1>

      <form action="" className=' items-center mt-10   border border-blue-500 md:mx-70 mx-10 mb-20 '>

       <div className='flex justify-center items-center mt-10 md:px-10 pb-8 flex-col px-5'>

          <input value={eventDetails.title} onChange={(e)=>seteventDetails({...eventDetails,title:e.target.value})}  className='border rounded-3xl px-4 py-3 border-blue-500 w-full   md:mx-20' type="text" placeholder='Enter Title*' />

          <input value={eventDetails.image} onChange={(e)=>seteventDetails({...eventDetails,image:e.target.value})} className='mt-3 border rounded-3xl px-4 py-3 border-blue-500 w-full md:mx-20' type="text" placeholder='image url*' />
          <input value={eventDetails.date} onChange={(e)=>seteventDetails({...eventDetails,date:e.target.value})} className='mt-3 border rounded-3xl px-4 py-3 border-blue-500 w-full md:mx-20' type="date" placeholder='date' />
           <input value={eventDetails.place} onChange={(e)=>seteventDetails({...eventDetails,place:e.target.value})} className='mt-3 border rounded-3xl px-4 py-3 border-blue-500 w-full md:mx-20' type="text" placeholder='place*' />
           <input value={eventDetails.phone} onChange={(e)=>seteventDetails({...eventDetails,phone:e.target.value})} className='mt-3 border rounded-3xl px-4 py-3 border-blue-500 w-full md:mx-20' type="text" placeholder='phone*' />




       </div>

        <div className='flex justify-center'>
          <button  type='button' onClick={handleAdd}  className=' mb-5 rounded-4xl bg-blue-500 hover:bg-blue-600 px-4 py-3 text-white'>Submit</button>
  
           <button type='button' onClick={handleReset} className='ms-3 mb-5 bg-amber-600 rounded-4xl hover:bg-amber-700 px-5 py-3 text-white'>Reset</button>
        </div>
       

      </form>
     </div>


     {/* events */}


           <div >

              <h1 className='text-center font-bold text-2xl text-blue-500 underline'>ONGOING EVENTS</h1>
               <div className='md:grid grid-cols-3 mt-5 p-3'>

               
                {events?.length>0?
                events?.map((item)=>(   
                  <div className='border mx-3 my-3 rounded border-blue-500 flex justify-center items-center flex-col'>
                     <h1 className='text-2xl font-serif text-amber-900 my-3'>{item?.title}</h1>
                     <img className='rounded-3xl 'style={{height:"200px",width:"300px"}}  src={item?.image} alt="" />
                     <p className='mt-2 font-semibold'>DATE : {item?.date}</p>
                     <p>VENUE : {item?.place}</p>
                     <p className='text-amber-600'>To Register : contact-{item?.phone}</p>
                     <button className='underline text-blue-600 mb-2'>view details</button>
                     <button type='button' onClick={()=>deleteEvent(item._id)} className='ms-3 mb-5 bg-red-700 rounded-4xl hover:bg-red-900 px-5 py-3  text-2xl text-white'><FontAwesomeIcon icon={faXmark}/></button>

                   </div> ))
                   
                   :
                  <p>Loading!........</p>
                } 

                   
               

               </div>
              
              </div>





      </div>
            


    </div>

          <ToastContainer position='top-center' theme='colored' autoClose={2000}/>

    <Footer/>
    </>
  )
}

export default Adminnews