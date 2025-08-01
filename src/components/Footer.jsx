import { faFacebook, faInstagram, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faHeart } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (

    <>
    <div id='footer' className=' flex justify-center text-white'>
      <div>
        <h1 className='md:text-5xl text-3xl mt-10 text-center'>TravelTales</h1>
        <ul className='flex  mt-5 md:text-lg text-sm '>

          <Link to={'/user-home'}><li className='px-3'>HOME</li></Link>
          <li className='px-3'>ABOUT</li>
          <Link to={'/contacts'}><li className='px-3'>CONTACT</li></Link>
          <Link to={'#pblogs'}><li className='px-3'>BLOGS</li></Link>
          <Link to={'/resources'}><li className='px-3'>REVIEWS</li></Link>
         
        </ul>

        <h1 className='text-center mt-10 text-xl'>Stay In Touch</h1>
          <div className='mt-5 mb-5 text-center' >
            <FontAwesomeIcon icon={faFacebook} className='fa-2x px-3'/>
            <FontAwesomeIcon icon={faInstagram} className='fa-2x px-3'/>
            <FontAwesomeIcon icon={faTwitter} className='fa-2x px-3'/>
            <FontAwesomeIcon icon={faLinkedin} className='fa-2x px-3'/>
            <FontAwesomeIcon icon={faEnvelope} className='fa-2x px-3'/>


          </div>
      </div>

    </div>

     <div className='bg-black text-center p-4'>
      <p className='text-white' style={{fontSize:'10px'}}>Copyright @ 2025 All Rights reserver | This website is made by <span className='text-amber-300' > <FontAwesomeIcon icon={faHeart} className='mx-1'/></span>ShifaJoshy</p>
    </div>
    
    
    
    
    </>
  )
}

export default Footer