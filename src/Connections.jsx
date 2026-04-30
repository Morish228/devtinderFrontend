import React, { useEffect } from 'react'
import { baseurl } from './utils/constants'
import axios from "axios"
import { useDispatch, useSelector } from 'react-redux'
import { addConnection } from './features/counter/Connectionslice'

const Connections = () => {
  const dispatch = useDispatch()
  const connections = useSelector((store)=>store.connection)
  
  const fetchdata = async()=> {
    try {

    const res =   await axios.get(baseurl+"user/connections",{
        withCredentials:true
      })

      dispatch(addConnection(res.data.data))

    } catch (error) {
      console.log("entered")
      console.log(error)
    }
  }

  useEffect(()=>{
     fetchdata()
  },[])
   if(!connections)return 
  if(connections.length==0) return <div> NO CONNECTIONS</div>
  return (
   

  <div className=" flex flex-col items-center my-10">
    <h1 className=" font-bold text-2xl "> Connections</h1>
    {
      connections.map((connection,index)=>{
        const{firstName,lastName,age,skills,avatarUrl,gender}=connection
        return (
          <div key = {index} className="flex items-center gap-6 bg-base-200 p-4 rounded-xl shadow-md w-[500px]">
            <img src = {avatarUrl}   className="w-20 h-20 rounded-full object-cover" />

               <div className="flex flex-col">
          <h2 className="text-lg font-semibold">
            {firstName} {lastName}
          </h2>

          <p className="text-sm text-gray-500">{gender}</p>

          <p className="text-sm">Age: {age}</p>

          <p className="text-sm">
            Skills: {Array.isArray(skills) ? skills.join(", ") : skills}
          </p>
        </div>
          </div>
        )
      })
    }





  </div>
  )
}

export default Connections
