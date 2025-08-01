import React, { createContext,  useState } from 'react'



// CRETAE A constext ..................


export const adminProfileUpdateStatusContext = createContext({})

export const userProfileUpdateStatusContext = createContext({})



function Contextshare({children}) {

// valuse to be shared
// states to store share values

const[adminProfileUpdateStatus,setadminProfileUpdateStatus]=useState({})


const[userProfileUpdateStatus,setuserProfileUpdateStatus]=useState({})



  return (
    
    <adminProfileUpdateStatusContext.Provider value={{adminProfileUpdateStatus , setadminProfileUpdateStatus}}>


    <userProfileUpdateStatusContext.Provider value={{userProfileUpdateStatus , setuserProfileUpdateStatus}}> 


      {children}
      
      
      </userProfileUpdateStatusContext.Provider>



    </adminProfileUpdateStatusContext.Provider>
  )
}

export default Contextshare