import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import { googleLoginApi, loginApi, registerApi } from '../../services/AllApis'
 import {GoogleLogin} from '@react-oauth/google';
 import { jwtDecode } from 'jwt-decode'



function Auth({ register }) {

  // state to accept register user values

  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""
  })
  // console.log(userDetails);


  // for navigarion after login
  const navigate = useNavigate()



  // fun to register a user/admin

  const handleRegister = async () => {
    const { username, password, email } = userDetails

    if (!username || !password || !email) {
      toast.info('please fill compleatly')
    }
    else {
      const result = await registerApi({ username, password, email })
      // console.log(result);
      if (result.status == 200) {
        toast.success('Regitration successful')
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
        navigate('/')
      }
      else if (result.status == 406) {
        toast.warning(result.response.data)
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })

      }
      else {
        toast.error('something went wrong')
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      }

    }
  }


  // fun to login a user/admin
  const handleLogin = async () => {

    const { email, password } = userDetails

    if (!email || !password) {
      toast.info('please fill all details')
    }
    else {

      const result = await loginApi({ email, password })
      //  console.log(result);

      if (result.status == 200) {

        toast.success('login successful')

        // add user details to browser storage for future use
        sessionStorage.setItem('existingUser', JSON.stringify(result.data.existingUser))
        sessionStorage.setItem('token', result.data.token)

        setUserDetails({
          username: "",
          email: "",
          password: ""
        })

        // navigation.............

        if (result.data.existingUser.email == 'traveltales@gmail.com') {

          setTimeout(() => {
            navigate('/admin-dashboard')
          }, 2002)

        }
        else {

          setTimeout(() => {
            navigate('/user-home')
          }, 2002)
        }



      }

      else if (result.status == 403 || result.status == 406) {


        toast.warning(result.response.data || 'invalid credentials')
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })

      }
      else {

        toast.error('something went erong')
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      }

    }

  }


  
  // (fun to acces google login credentials) - LOGIN VIA google mail

  const handleGoogleLogin=async(credentialResponse)=>{
    // console.log(credentialResponse);

    // to decode datas
    const details = jwtDecode(credentialResponse.credential)
    // console.log(details);

    const result = await googleLoginApi({username:details.name,email:details.email,password:'googlepassword',photo:details.picture})
    console.log(result);

      if(result.status == 200){

        toast.success('login successful')
        
        // add user details to browser storage for future use
        sessionStorage.setItem('existingUser',JSON.stringify(result.data.existingUser))
        sessionStorage.setItem('token',result.data.token)

// navigation.............

         setTimeout(()=>{
        navigate('/user-home')
        },2002)
      }
   else {
           toast.error('something went erong')
          
       }
    
    
  }


  return (

    <>

      <div id='background' className='h-screen w-full'>

        <h1 className='md:text-5xl text-3xl pt-8 pe-30 flex justify-end text-gray-700  font-bold font-serif  ' >TravelTales</h1>
        <div className='flex justify-end pe-5' style={{ marginTop: '-60px' }}><img style={{ height: '80px', width: '80px', borderRadius: '50%' }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTimOWhT_24vIZT2vpUNTuJ3pPyeXPR43pYnwYyyvTM4khQkf3nW9Z5K--bcMW9M_RBodQ&usqp=CAU" alt="no image" /> </div>




        <div >
          <div className='md:grid grid-cols-[1fr_3fr_1fr] w-full mt-20 md:mt-10  '>
            <div > </div>

            <div className='md:grid grid-cols-2 w-full  rounded '>

              {register ? <div className='rounded'>
                <img style={{ height: '650px', marginTop: '-50px' }} className='w-full pb-20 rounded-3xl px-5 md:px-0 ' src=" https://i.pinimg.com/736x/dc/85/c7/dc85c78dd2808efb4d50ddccc636f386.jpg" alt="" />

                <h1 className='text-white ms-7 md:ms-4 font-bold text-5xl' style={{ marginTop: '-250px' }}>Join The Adventure</h1>
                <p className='text-white mt-3 ms-4 pe-3  md:flex hidden'>Create an account to start documneting your travels and preserve your memories....</p>

              </div>
                :
                <div>
                  <img style={{ height: '650px', marginTop: '-50px' }} className='w-full pb-20 rounded-3xl px-5 md:px-0 ' src="https://img.freepik.com/premium-photo/natural-beautiful-scenery-adventure-travel-destination-amazing-nature-scenery_1105964-19376.jpg" alt="" />

                  <h1 className='text-white ms-7 md:ms-4 font-bold text-5xl' style={{ marginTop: '-250px' }}>Capture Your Journeys</h1>
                  <p className='text-white mt-3 ms-4 pe-3 md:flex hidden'>Record your travel experience and memories in your personal travel journal...</p>
                </div>
              }


              <div>
                <div className='mx-10 md:mx-0 md:py-10 py-0 px-0 md:px-5 bg-white rounded '>

                  <form action="" className='md:p-5 rounded flex justify-center items-center flex-col w-full '>


                    {register ? <h1 className='text-blue-900 font-bold md:text-4xl  text-3xl md:mt-5 mt-29'>Create An Account</h1>
                      :

                      <h1 className='text-blue-900 font-bold text-4xl md:mt-5 mt-25 mb-5'>Login</h1>}


                    {register && <div className='my-5 w-full '>
                      <input value={userDetails.username} onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} type="text" placeholder='Username' className='w-full bg-gray-300 rounded-xl p-2 mt-5' />
                    </div>}

                    <div className='mb-3 w-full '>
                      <input value={userDetails.email} onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })} type="text" placeholder='Email' className='bg-gray-300 w-full  rounded-xl p-2' />
                    </div>

                    <div className='mb-3 w-full'>
                      <input value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} type={register ? "text" : "password"} placeholder='Password' className='w-full  rounded-xl p-2 bg-gray-300' />
                    </div>

                    <div className='my-3 w-full'>

                      {register ? <button type='button' onClick={handleRegister} className='w-full bg-blue-400 rounded-3xl p-2 text-2xl text-white hover:bg-blue-500'>Register</button>
                        :
                        <button type='button' onClick={handleLogin} className='w-full bg-blue-400 rounded-3xl p-2 text-white text-2xl hover:bg-blue-500'>Login</button>}

                    </div>
{/*google login    */}

                    {!register && <div>
                      <p className='text-blue-900 font-bold  text-center'>OR</p>

                      <div className='my-2 w-full rounded-3xl'>
                        
                        <GoogleLogin 
                  onSuccess={credentialResponse => {
                  // console.log(credentialResponse);
                  handleGoogleLogin(credentialResponse)
                       }}
                  onError={() => {
                     toast.error('Login failed')

                    //  console.log('Login Failed');
                        }}
                    />

                      </div>

                    </div>}

                    <div className='text-white'>

                      {register ? <p className='text-black mt-3 pb-20 md:pb-0 '>Are you Already a User? <Link to={'/'} className='text-blue-500 underline'>Login</Link></p>
                        :
                        <p className='text-black mt-3 pb-20 md:pb-0 '  >Are you a New User? <Link to={'/register'} className='text-blue-500 underline '>Create an Account</Link></p>}

                    </div>


                  </form>

                </div>

              </div>
            </div>



            <div></div>
          </div>
        </div>




      </div>

      <ToastContainer position='top-center' theme='colored' autoClose={2000} />


    </>
  )
}

export default Auth