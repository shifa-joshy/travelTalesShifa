import React from 'react'

function Pagenotfound() {

  return (

    <>

     <div className='md:grid grid-cols-3 w-full mt-10'> 
      <div></div>

      <div className='flex justify-center items-center flex-col'>
        
        <img src="https://static.vecteezy.com/system/resources/thumbnails/006/549/647/small/404-landing-page-free-vector.jpg" alt="no image" className='w-full mt-20' />

        <div className='text-center'>
          <p className='text-1xl mt-10'>OOPS!!</p>
          <h1 className=' md:text-5xl mt-3'>Look Like You're Lost</h1>
          <p className='mt-3 md:text-2xl'>The page you are looking for is not available...</p>


        </div>

        <button className='mt-5 bg-pink-900 rounded text-2xl text-white px-4 py-3 hover:border hover:bg-white hover:text-blue-900'>Back Home</button>

      </div>

      <div></div>
     </div>

    
    
    
    
    
    </>
  )
}

export default Pagenotfound