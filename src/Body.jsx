import React, { useEffect } from 'react'
import Navbar from './Navbar'
import { Outlet, useNavigate } from 'react-router-dom'
import Footer from './Footer'
import axios from 'axios'
import { baseurl } from './utils/constants'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from './features/counter/Userslice'
const Body = () => {
  const dispatch = useDispatch()
  const Navigate = useNavigate()
  const user = useSelector((store)=> store.user)
  
  const fetchUser = async()=>{
    try {
       const  res =  await axios.get(baseurl + "profile",{
     withCredentials:true
  })
  // refresh krne se store null hora tha so jese he refresh bjega , use effect chlega , it calls fetch user , it finds user , store ke andr again user
  // ajega instead of null
  dispatch(addUser(res.data))

      
    } catch (error) {
      Navigate("/login")
      
      
    }
  }
 useEffect(()=>{if(!user){fetchUser()}},[])
  
  return (
   <div>
  <Navbar />
  <main className="pb-20">
    <Outlet />
  </main>
  
</div>
  )
}

export default Body
