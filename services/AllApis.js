
import { commonApi } from "./commonApi"
import { serverurl } from "./serverurl"


// ,........COOMON APIs...........

// 1)To register a user/admin


export const registerApi = async(reqBody)=>{
    return await commonApi('POST',`${serverurl}/register`,reqBody)
  }

  
//api to login a user

export const loginApi = async(reqBody)=>{
    return await commonApi('POST',`${serverurl}/login`,reqBody)
  }

  //api to -google login......

export const googleLoginApi = async(reqBody)=>{
    return await commonApi('POST',`${serverurl}/google-login`,reqBody)
  }

  


      // apt to update  profile

 export const editProfileApi = async(reqBody,reqHeader)=>{
    return await  commonApi('PUT',`${serverurl}/edit-profile`,reqBody,reqHeader)
  }


  // ...............USERS..........................................

  // api to add blog details

  export const addBlogApi = async(reqBody,reqHeader)=>{
    return await  commonApi('POST',`${serverurl}/add-blog`,reqBody,reqHeader)
   }


//  api to get all blog details-home page

  export const homeBlogApi = async(reqBody)=>{
    return await  commonApi('GET',`${serverurl}/home-blogs`)
  }

  //  api to get all blog details -user inbox page  + search btn activity too

  export const allBlogsUserApi = async(searchkey)=>{
    return await  commonApi('GET',`${serverurl}/all-blogs-user?search=${searchkey}`)
  }

  // api to get single blog details with id
    export const viewBlogApi = async(id)=>{
    return await  commonApi('GET',`${serverurl}/view-blog/${id}`)
  }
   
   // api to get single ser added blog details with id
    export const getUserBlogApi = async(reqHeader)=>{
    return await  commonApi('GET',`${serverurl}/user-blogs`,"",reqHeader)
  }

  // to delete a blog-from user/admin

   export const deleteBlogApi = async(id)=>{
    return await  commonApi('DELETE',`${serverurl}/delete-blog/${id}`)
  }
   

  // ...............ADMIN APIs................................


   //  api to get all blog details -admin blogs

  export const allBlogApi = async()=>{
    return await  commonApi('GET',`${serverurl}/all-blogs`)
  }

   // api to get all users list

    export const getAllUserApi = async()=>{
    return await  commonApi('GET',`${serverurl}/all-users`)
  }

    // to delete a user

   export const deleteUserApi = async(id)=>{
    return await  commonApi('DELETE',`${serverurl}/delete-user/${id}`)
  }

   // api to add events

  export const addEventApi = async(reqBody)=>{
    return await  commonApi('POST',`${serverurl}/add-event`,reqBody)
   }


  //  api to get all events

    export const getAllEventApi = async()=>{
    return await  commonApi('GET',`${serverurl}/all-events`)
  }

      // API TO DELETE A event

   export const deleteEventApi = async(id)=>{
    return await  commonApi('DELETE',`${serverurl}/delete-event/${id}`)
  }