import React from 'react'
import Userheader from '../components/Userheader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelopeOpenText, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'

function Contacts() {
  return (
    <>
    <Userheader/>

      <div className='md:grid gird-cols-[1fr_4fr_1fr]  my-5'>
      <div></div>

      <div className=' p-5'>


        <h1 className='mt-3 text-center md:text-6xl text-5xl font-serif '>CONTACTS</h1>

        <p  className='text-justify md:text-center mt-4 md:mt-2 p-3 md:px-20 '>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab totam fugit nam voluptates repellat ea facilis hic error ad iure. Facere sequi magni autem dicta perspiciatis delectus repudiandae molestiae quo. Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum, facere sint neque vero dolor nostrum! Illum ad optio delectus, cupiditate, consequatur sapiente necessitatibus dolorum labore debitis voluptates odio vero commodi.</p>

           <div className='md:grid grid-cols-3 md:mt-20 mt-10 '>

          <div className='flex justify-center items-center'>

              <div style={{width:'50px',height:'50px',borderRadius:'50%'}} className='bg-gray-400  flex justify-center items-center'>
                <FontAwesomeIcon icon={faLocationDot}  className='fa-2x'/>
              </div>
             <div className='ms-5'>
                <p>123 Main Street,Apt 4B,</p>
                <p>Anytown ,CA 91234</p>
             </div>

          </div>
           
            <div className='flex justify-center items-center mt-10 md:mt-0 me-10 md:me-0'>

              <div style={{width:'50px',height:'50px',borderRadius:'50%'}} className='bg-gray-400  flex justify-center items-center'>
                <FontAwesomeIcon icon={faPhone}  className='fa-2x'/>
              </div>
             <div className='ms-5'>
                <p>+91 9876546787</p>
                
             </div>

          </div>

           <div className='flex justify-center items-center mt-10 md:mt-0'>

              <div style={{width:'50px',height:'50px',borderRadius:'50%'}} className='bg-gray-400  flex justify-center items-center'>
                <FontAwesomeIcon icon={faEnvelopeOpenText}  className='fa-2x'/>
              </div>
             <div className='ms-5'>
                <p>Traveltales@gmail.com</p>
             
             </div>

          </div>

         </div>

      </div>

      <div></div>
    </div>


    <p className='mt-20 text-center text-xl text-amber-600'>If you have any questions or business inquiries, fill in the form below or feel free to contact me directly via my email any time</p>

      <div className='mt-10'>
      <h1 className='text-center font-bold text-2xl text-blue-500'>SENT ONE MESSAGE</h1>

      <form action="" className=' items-center mt-10   border border-blue-500 md:mx-70 mx-10 mb-20 '>

       <div className='flex justify-center items-center mt-10 md:px-10 pb-8 flex-col px-5'>

          <input className='border rounded-3xl px-4 py-3 border-blue-500 w-full   md:mx-20' type="text" placeholder='Enter Name' />

          <input className='mt-3 border rounded-3xl px-4 py-3 border-blue-500 w-full md:mx-20' type="text" placeholder='Enter Mailid' />

          <textarea className='mt-3 border rounded-3xl px-4 py-3 border-blue-500 w-full md:mx-20' name="" placeholder='message' id=""></textarea>
       </div>

        <div className='flex justify-center'>
          <button className=' mb-5 rounded-4xl bg-blue-500 hover:bg-blue-600 px-4 py-3 text-white'>Submit</button>
  
           <button className='ms-3 mb-5 bg-amber-600 rounded-4xl hover:bg-amber-700 px-5 py-3 text-white'>Resst</button>
        </div>
       

      </form>
     </div>




      
    
    
    <Footer/>
    </>
  )
}

export default Contacts