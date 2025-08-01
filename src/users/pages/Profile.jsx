import React, { useContext, useEffect, useState } from 'react'
import Userheader from '../components/Userheader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowCircleUp, faCircleCheck, faPlus, faUpload, faXmark } from '@fortawesome/free-solid-svg-icons'
import Editprofile from '../components/Editprofile'
import { Link } from 'react-router-dom'
import { faAdd } from '@fortawesome/free-solid-svg-icons/faAdd'
import { toast, ToastContainer } from 'react-toastify'
import { addBlogApi, deleteBlogApi, getUserBlogApi } from '../../../services/AllApis'
import { userProfileUpdateStatusContext } from '../../context/Contextshare'
import { serverurl } from '../../../services/serverurl'


function Profile() {


  // state for modal
  const[modalstatus ,setModalStatus]=useState(false)

  // state for the url
  const[preview,setPreview]=useState("")

 // state for all the uploaded imgs
 const[allUploadedimg,setAllUploadedimg]=useState([])

 // STATE FOR PLACING TOKEN 
 const[token,setToken]=useState("")




  // state to accept blog details

  const[blogDetails ,setblogDetails]=useState({
      title:"",
      author:"",
      date:"",
      imageurlmain:"",
      imageurlsecond:"",
      imageurlthird:"",
      introduction:"",
      mbody:"",
      sbody:"",
      conclusion:"",
      cline:"",
      uploadimage:[]


  })

  console.log(blogDetails);

  // blogstatus
 const[blogstatus,setblogstatus]=useState([]) 

 // state to store user added blogs
const[userBlogs,setUserBlogs]=useState([])

   // state to delter status
    const[deleteStatus,setDeleteStatus]=useState({})

// ....................................................

    // state for user datils in session storage
     const[userdetails,setuserdetails]=useState({
      username:"",
      bio:"",
      profile:""
     })

  //call context state value
  
const{userProfileUpdateStatus}=useContext(userProfileUpdateStatusContext)

// ............................................


  // fun to accept upload imgs
   const handleUpload=(e)=>{

    const fileArray=blogDetails.uploadimage
    fileArray.push(e.target.files[0])
    setblogDetails({...blogDetails,uploadimage:fileArray})

// deisghn part.............................

    // make url of imgs
      const url = URL.createObjectURL(e.target.files[0])
       setPreview(url);
    // ADD ALL url if IMG TO a array
      let image =allUploadedimg
      image.push(url)
      setAllUploadedimg(image)

    
   }

 // fun to reset

 const handleReset=()=>{
        setblogDetails({
         title:"",
      author:"",
      date:"",
      category:"",
      imageurlmain:"",
      imageurlsecond:"",
      imageurlthird:"",
      introduction:"",
      mbody:"",
      sbody:"",
      conclusion:"",
      cline:"",
      uploadimage:[]
   })

      setPreview("")
      setAllUploadedimg([])     
      }
  

  // fun to add blog deatils -to backend
  const handleSubmit = async()=>{

    const{title,author, date,category,imageurlmain, imageurlsecond, imageurlthird,introduction,
      mbody, sbody,conclusion,cline, uploadimage}=blogDetails

      if(!title || !author ||  !date || !category || !imageurlmain || !imageurlsecond || !imageurlthird || !introduction ||
      !mbody ||  !sbody || !conclusion || !cline || !uploadimage){
         
        toast.info('please complete the form properly')
     }
     else{

// craete form data-for reqbody  

       const reqbody = new FormData()

       for( let key in blogDetails){

         if(key != 'uploadimage'){

         reqbody.append(key,blogDetails[key])

         }
         else{
          blogDetails.uploadimage.map((item)=>{
            reqbody.append("uploadimage",item)
          })
         }
       }
       

  //  create reqHeader

          const reqHeader ={
            "Authorization":`Bearer ${token}`
          }

//  api call         

  const result = await addBlogApi(reqbody,reqHeader)
  console.log(result);
   if(result.status == 200){
       toast.success('blog added successfully')
       setblogstatus(result.data)

     }else if(result.status == 401){
          toast.warning(result.response.data)

     }
    else{
       toast.error('something went wrong')
          }
       handleReset()   
     setModalStatus(false)

     }



  }


  // fun to get uploaded blogs
  const userAddedBlogs=async(token)=>{
    
  const reqHeader ={
            "Authorization":`Bearer ${token}`
          }
      const result =await getUserBlogApi(reqHeader)
    //  console.log(result);
     setUserBlogs(result.data)
  }


  // fun to delete blog
  const deleteBlog =async(id)=>{
    const result =await deleteBlogApi(id)
     console.log(result);

  if(result.status ==200){
     setDeleteStatus(result)
     toast.success('blog deleted')
  }

  }
 
 
  
  useEffect(()=>{
     if(sessionStorage.getItem("token")){
        const tok =sessionStorage.getItem("token")
        setToken(tok)
     userAddedBlogs(tok)

     }

  },[blogstatus,deleteStatus])

  // to  acces userdetails 

  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      setToken(sessionStorage.getItem('token'))
      const user =JSON.parse(sessionStorage.getItem('existingUser'))
      setuserdetails({username:user.username,
          bio:user.bio,
          profile:user.profile
      })
    }
  },[userProfileUpdateStatus])



  return (

    <>
    <Userheader/>

  
  
 
  
          <div className='w-full'  style={{height:'200px'}}>
            <img className='w-full'  style={{height:'200px'}} src="https://images.squarespace-cdn.com/content/v1/5428c2cde4b0e88c57a4c022/1629880776622-2QZ1LXB93GUYD6CIKMQI/edgewaterwanakaPrint-WEBSITE.jpg" alt="" />
          </div>
  
  
     
         <div style={{width:'230px',height:'230px',borderRadius:'50%',marginTop:'-130px',marginLeft:'70px'}} className='p-3 flex justify-center item-center bg-white '>
    
            <img src={userdetails.profile ==""?  "https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740":userdetails.profile?.startsWith('https')?userdetails.profile:`${serverurl}/imageupload/${userdetails.profile}`} alt=" no image" style={{width:'200px',height:'200px' ,borderRadius:'50%'}} />
            
            </div>

            <div className='md:flex  my-5 md:px-20 px-10'>
    
              <div className='flex items-center justify-center'>
                <h1 className='text-3xl ms-3'>{userdetails.username}</h1>
                <FontAwesomeIcon icon={faCircleCheck} className='ms-3 text-blue-400 mt-2'/>
              </div>
                <div  className='border border-blue-500 md:ms-20  mt-5 b text-blue-600 rounded-4xl px-7   py-3'>
                <h1 className='font-serif md:text-3xl text-2xl  '>Total Uploaded  Blogs: {userBlogs.length}</h1>
                </div>
                <Editprofile/>
    
    
            </div>
             <p className='text-justify md:px-20 px-10 my-5 text-lg'>{userdetails.bio?userdetails.bio:'Hey !Welcome to my gallery'}</p>


            <button onClick={()=>setModalStatus(true)} className='text-2xl ms-20 mt-5 font-serif border px-4 py-3 border-blue-500 hover:text-blue-700 rounded-4xl'>Upload Blog <FontAwesomeIcon icon={faUpload} className='text-blue-500'/></button>

            <hr className='text-blue-500 my-10 font-bold' />

            {/* all bolgs */}

             <div className='mb-10'>

               <h1 className='text-center font-semibold text-3xl font-serif text-blue-500 underline'>MY BLOGS</h1>

             {userBlogs?.length>0?
             userBlogs?.map((item)=>(  
              <div className='bg-blue-100 md:mx-30 mx-3 mt-10  md:p-10 p-2 rounded'>
   
                <div className='md:grid grid-cols-[1fr_2fr]'>
                   <div>
                <img className='rounded-xl' src={item?.imageurlmain} alt="no image" style={{ height:'400px',width:'100%'}}   />
  
                  
  
                  </div>
  
                  
                  <div className='md:px-10 px-3' >
  
                    <h1 className='text-3xl'>{item?.title}</h1>
  
                    <h1 className='text-2xl mt-10 text-amber-600'>{item?.introduction.slice(0,100)}...</h1>
                    <p className='text-justify pe-6 mt-3 hidden md:flex'>{item?.mbody.slice(0,400)}...</p>

                    
                       
                      <Link to={`/profile-viewblog/${item._id}`}> <button className='bg-blue-400 hover:bg-blue-500 p-2 rounded text-white mt-5 md:ms-50 '>Read Blog</button></Link>

                        <button className='ms-3 bg-green-600 hover:bg-green-800 p-2 rounded text-white mt-5  '>Update</button>

                        <button type='button' onClick={()=>deleteBlog(item._id)} className='ms-3 bg-red-600 hover:bg-red-700 p-2 rounded text-white mt-5  '>Delete</button>
                       
                       
                     

  
                  </div>
  
               

  
                </div>
               </div> ))
               
               :
                 <img className=' w-1/2  md:ms-100 ms-20' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCOKF8X_oOmL7Io1XysiJsc5Um74yztY6pZg&s" alt="" />}
  
              
           </div>
  
   
      
     
{/* modal */}




  {modalstatus && <div className="relative z-10" aria-labelledby="dialog-title" role="dialog" aria-modal="true">
   
    <div className="fixed inset-0 bg-gray-500/75 transition-opacity" aria-hidden="true"></div>

    <div className="fixed inset-0 z-10 w-screen   ">
      <div className="flex  items-end justify-center p-4 text-center sm:items-center sm:p-0  ">
        
        <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-4xl">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 h-auto min-h-[200px] max-h-[90vh] overflow-y-auto ">
            
             

              <div className="mt-3 text-center border border-blue-500 px-10 py-3 rounded-3xl sm:mt-0 sm:ml-4 sm:text-left">

                <div className='md:flex justify-between'>
                  <h3 className=" font-bold  text-3xl font-serif text-blue-500" id="dialog-title">Add Your Blog</h3>

                 

                  <div>
                    <button type='button' onClick={handleSubmit} className='border px-3 py-1 border-blue-500 bg-blue-400 text-white text-xl font-bold hover:bg-blue-600 rounded-4xl'>ADD <FontAwesomeIcon icon={faAdd}/></button>
                    
                    <FontAwesomeIcon icon={faXmark} className='fa-2x ms-3 px-2 bg-gray-200' onClick={()=>setModalStatus(false)}/>

                    </div>
                 
                  
                </div>
                

                <div className="mt-2">
                  <form action="">
                    <input value={blogDetails.title} onChange={(e)=>setblogDetails({...blogDetails,title:e.target.value})} type="text" placeholder='Title of the Blog*' name="" id="" className='border w-full border-blue-500 rounded px-2 py-2 my-3' />

                    <input value={blogDetails.author} onChange={(e)=>setblogDetails({...blogDetails,author:e.target.value})} type="text" placeholder='Writter name*' name="" id="" className='border w-full border-blue-500 rounded px-2 py-2 mb-3' />

                    <input value={blogDetails.date} onChange={(e)=>setblogDetails({...blogDetails,date:e.target.value})} type="date"  name="" id="" className='border border-blue-500 rounded px-2 py-2 mb-3 text-blue-500' /> 

                    <select value={blogDetails.category} onChange={(e)=>setblogDetails({...blogDetails,category:e.target.value})} name="" id="" className='border border-blue-500 rounded px-2 py-2 mb-3 text-blue-500 ms-5' val >
                      <option value="Kerala">kerala</option>
                      <option value="India">India</option>
                      <option value="Newsland">Newsland</option>
                      <option value="Europe">Eurpoe</option>
                      <option value="Italy">Italy</option>
                      <option value="Germany">Germany</option>
                      <option value="Others">Others</option>
                      
                    </select>

                    
                   

                    <input value={blogDetails.imageurlmain} onChange={(e)=>setblogDetails({...blogDetails,imageurlmain:e.target.value})} type="text" placeholder='Imageurl-main*' name="" id="" className='border w-full border-blue-500 rounded px-2 py-2 mb-3' />

                    <input value={blogDetails.imageurlsecond} onChange={(e)=>setblogDetails({...blogDetails,imageurlsecond:e.target.value})} type="text" placeholder='Imageurl-1*' name="" id="" className='border w-full border-blue-500 rounded px-2 py-2 mb-3' />

                    <input value={blogDetails.imageurlthird} onChange={(e)=>setblogDetails({...blogDetails,imageurlthird:e.target.value})} type="text" placeholder='Imageurl-2*' name="" id="" className='border w-full border-blue-500 rounded px-2 py-2 mb-3' />

                    
                   <textarea value={blogDetails.introduction} onChange={(e)=>setblogDetails({...blogDetails,introduction:e.target.value})} rows={3} type="text" placeholder='Introduction of th blog*' name="" id="" className='border w-full border-blue-500 rounded px-2 py-2 mb-3 ' />

                   <textarea value={blogDetails.mbody} onChange={(e)=>setblogDetails({...blogDetails,mbody:e.target.value})} rows={6} type="text" placeholder='Body  of the blog*' name="" id="" className='border w-full border-blue-500 rounded px-2 py-2 mb-3 ' />

                   <textarea value={blogDetails.sbody} onChange={(e)=>setblogDetails({...blogDetails,sbody:e.target.value})} rows={6} type="text" placeholder='Body of the blog' name="" id="" className='border w-full border-blue-500 rounded px-2 py-2 mb-3 ' />

                   <textarea value={blogDetails.conclusion} onChange={(e)=>setblogDetails({...blogDetails,conclusion:e.target.value})} rows={6} type="text" placeholder='Conclusion of the blog*' name="" id="" className='border w-full border-blue-500 rounded px-2 py-2 mb-3 ' />

                  
                 <input value={blogDetails.cline} onChange={(e)=>setblogDetails({...blogDetails,cline:e.target.value})} type="text" placeholder=' Closing Line*' name="" id="" className='border w-full border-blue-500 rounded px-2 py-2 mb-3' />
{/* imgs-1-shw last upload img */}
             <div className='flex'>
                  <div>
                    <h1 className='font-serif text-xl mt-3 text-blue-500'>Upload Your Photographs</h1>

                    {!preview?
                     <label htmlFor="uploadbookimg">
                   <input onChange={(e)=>handleUpload(e)} type="file" id='uploadbookimg' style={{display:'none'}} />
                   <img src="https://www.lifewire.com/thmb/TRGYpWa4KzxUt1Fkgr3FqjOd6VQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/cloud-upload-a30f385a928e44e199a62210d578375a.jpg" alt="no image" style={{height:'250px',width:'250px'}} />
                </label>
                :
               <img src={preview} alt="no image" style={{height:'250px',width:'250px'}} className='rounded-xl' />

                }
                  </div>

{/*img-2- show all upload imgs  */}
  
          {preview && <div className='mt-10 flex items-center'>
              
               {allUploadedimg?.map((item)=>( 

                 <img src={item} style={{width:'50px',height:'50px'}} className='mx-2' />
                 
                 ))}
  
              {allUploadedimg.length<2 &&
              <label htmlFor="uploadbookimg">
                 <input onChange={(e)=>handleUpload(e)}  type="file" id='uploadbookimg' style={{display:'none'}} />
                 <FontAwesomeIcon icon={faPlus} className='p-2 shadow-lg  bg-gray-300 border border-white ms-4'/>
              </label>}
  
               
             </div>}

             </div>


           <button type='button' onClick={handleSubmit} className='md:ms-130 border px-3 py-1 border-blue-500 bg-blue-400 text-white text-xl font-bold hover:bg-blue-600 rounded-4xl'>ADD <FontAwesomeIcon icon={faAdd}/></button>
           <button type='button' onClick={handleReset} className='ms-2 border px-3 py-1 border-amber-500 bg-amber-400 text-white text-xl font-bold hover:bg-amber-600 rounded-4xl'>Reset</button>
         

                  </form>
                </div>



              </div>
            
          </div>
         
        </div>
      </div>
    </div>
  </div>}

     








       <ToastContainer position='top-center' theme='colored' autoClose={2000}/>
 
    
    <Footer/>  
    </>
  )
}

export default Profile