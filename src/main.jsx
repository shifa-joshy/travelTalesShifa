import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import Contextshare from './context/Contextshare.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>


   <Contextshare> 
    
   <GoogleOAuthProvider clientId='731852369916-ajlt62m66a03njcgtbgb7mnkdbfkcn4v.apps.googleusercontent.com'>
    
     <App />
     
     </GoogleOAuthProvider>
  
    
    
    
    </Contextshare>


    </BrowserRouter>

  </StrictMode>,
)
