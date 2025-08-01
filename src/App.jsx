import { Route, Routes } from 'react-router-dom'
import './App.css'
import Auth from './pages/Auth'
import Pagenotfound from './pages/Pagenotfound'
import Preloader from './components/Preloader'
import { useEffect, useState } from 'react'
import Userhome from './users/pages/Userhome'
import Userinbox from './users/pages/Userinbox'
import Contacts from './users/pages/Contacts'
import Profile from './users/pages/Profile'
import Resources from './users/pages/Resources'
import Viewblog from './users/pages/Viewblog'
import Admindashboard from './Admin/pages/Admindashboard'
import Adminuser from './Admin/pages/Adminuser'
import Adminblogs from './Admin/pages/Adminblogs'
import Adminsetting from './Admin/pages/Adminsetting'
import Adminnews from './Admin/pages/Adminnews'
import Adminviewblog from './Admin/pages/Adminviewblog'
import Adminviewuser from './Admin/pages/Adminviewuser'
import Profileblogview from './users/pages/Profileblogview'

function App() {

  // state for preloading

  const[isLoading ,setIsLoading]=useState(false)
  
  useEffect(()=>{
    setTimeout(()=>{
      setIsLoading(true)
    },5000)
  },[])
  

  return (


    <>
        


        {/* set paths */}
        
       

         <Routes>
                
         <Route path='/' element={isLoading ? <Auth/> : <Preloader/>}/>
          <Route path='/register' element={<Auth register/>}/>

             
              {/* 1)for users */}

           <Route path='/user-home' element={<Userhome/>}/>
           <Route path='/user-inbox' element={<Userinbox/>}/>
            <Route path='/contacts' element={<Contacts/>}/>
            <Route path='/viewblog/:id' element={<Viewblog/>}/>
           <Route path='/profile' element={<Profile/>}/>
           <Route path='/resources' element={<Resources/>} />
          <Route path='/profile-viewblog/:id' element={<Profileblogview/>}  />


          {/* 2)for admin */}

          <Route path='/admin-dashboard' element={<Admindashboard/>}  />
          <Route path='/admin-users' element={<Adminuser/>}  />
          <Route path='/admin-blogs' element={<Adminblogs/>}  />
          <Route path='/admin-settings' element={<Adminsetting/>}  />
          <Route path='/admin-news' element={<Adminnews/>}  />
          <Route path='/admin-viewblog/:id' element={<Adminviewblog/>}  />
          <Route path='/admin-viewuser/:id' element={<Adminviewuser/>}  />



               
           <Route path='*' element={<Pagenotfound/>}/>
           


         </Routes>
         
    </>
  )
}

export default App
