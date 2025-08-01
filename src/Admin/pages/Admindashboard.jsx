import React, { useEffect, useState } from 'react'
import Footer from '../../components/Footer'
import Adminheader from '../components/Adminheader'
import Adminsidebar from '../components/Adminsidebar'
import {  faUsers } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBlogger } from '@fortawesome/free-brands-svg-icons'
import { Bar, BarChart, CartesianGrid, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { allBlogApi, getAllUserApi } from '../../../services/AllApis'

function Admindashboard() {


  
  // states to get cout
  const[noOfBlogs,setnoOfBlogs]=useState('')
  const[noOfUsers,setnoOfUsers]=useState('')
  

  // dta for char
  const data = [
  {
    "name": "Page A",
    "uv": 4000,
    "pv": 2400
  },
  {
    "name": "Page B",
    "uv": 3000,
    "pv": 1398
  },
  {
    "name": "Page C",
    "uv": 2000,
    "pv": 9800
  },
  {
    "name": "Page D",
    "uv": 2780,
    "pv": 3908
  },
  {
    "name": "Page E",
    "uv": 1890,
    "pv": 4800
  },
  {
    "name": "Page F",
    "uv": 2390,
    "pv": 3800
  },
  {
    "name": "Page G",
    "uv": 3490,
    "pv": 4300
  }
]
  // piechart
const data01 = [
  {
    "name": "Group A",
    "value": 400
  },
  {
    "name": "Group B",
    "value": 300
  },
  {
    "name": "Group C",
    "value": 300
  },
  {
    "name": "Group D",
    "value": 200
  },
  {
    "name": "Group E",
    "value": 278
  },
  {
    "name": "Group F",
    "value": 189
  }
];
const data02 = [
  {
    "name": "Group A",
    "value": 2400
  },
  {
    "name": "Group B",
    "value": 4567
  },
  {
    "name": "Group C",
    "value": 1398
  },
  {
    "name": "Group D",
    "value": 9800
  },
  {
    "name": "Group E",
    "value": 3908
  },
  {
    "name": "Group F",
    "value": 4800
  }
];


const getDetails = async()=>{
  let result = await allBlogApi()
  setnoOfBlogs(result.data.length)

    let result1 = await getAllUserApi()
  setnoOfUsers(result1.data.length)


  
  

}

useEffect(()=>{
   getDetails()
},[])


  return (
    <>
    <Adminheader/>

    <div className='md:grid grid-cols-[1fr_4fr]' >

      <div><Adminsidebar/></div>

      <div className='p-4'>

         <div className='md:grid grid-cols-2 text-white mb-10'>

              <div className=' md:px-15'>
                  <div className='grid grid-cols-[1fr_3fr] bg-blue-950 rounded p-4'>
                       <div className='flex justify-center items-center'> 
                          <FontAwesomeIcon icon={faBlogger} className='fa-3x'/> 
                    </div>

                   <div >
                     <h1 className='text-2xl'>Total number of Blogs</h1>
                     <h1 className='text-4xl'>{noOfBlogs}+</h1>
                   </div>
                  </div>
              </div> 

             <div className='md:px-15 mt-4 md:mt-0' >
              <div className='grid grid-cols-[1fr_3fr] bg-blue-500 rounded p-4'>
                      <div className='flex justify-center items-center'>
                         <FontAwesomeIcon icon={faUsers} className='fa-3x'/>
                    </div>

                   <div>
                     <h1 className='text-2xl'>Total number of Users</h1>
                     <h1 className='text-4xl'>{noOfUsers}+</h1>
                   </div>
                  </div>
             </div>
         

            
    </div>

   {/*charts  */}
    <div className='md:grid grid-cols-2 px-5 my-10'>

          <div style={{width:'100%',height:'500px'}} className='px-10'>
            
          <ResponsiveContainer width={'100%'} height={'100%'}> 
              <BarChart  data={data}>
              <CartesianGrid strokeDasharray="3 3" /> 
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip /> 
              <Legend />
             <Bar dataKey="pv" fill="#8884d8" />
              <Bar dataKey="uv" fill="#82ca9d" />
             </BarChart>
          </ResponsiveContainer>

          </div>

          <div>

            <ResponsiveContainer width={'100%'} height={'100%'} >
              <PieChart width={730} height={250}>
              <Pie data={data01} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={50} fill="#8884d8" />
             <Pie data={data02} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#82ca9d" label />
            </PieChart>
            </ResponsiveContainer>

          </div>

        </div>

        
    
      </div>

      


    </div>  

  
    
    
    
    <Footer/>
    
    </>
  )
}

export default Admindashboard