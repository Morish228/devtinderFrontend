import React, { useEffect } from 'react'

import axios from "axios"
import { useDispatch, useSelector } from 'react-redux';
import { addRequest } from './features/Requestslice';
import { baseurl } from './utils/constants';
import { removeConnection } from './features/counter/Connectionslice';
import { removeRequest } from './features/Requestslice';


const Request = () => {
  const dispatch = useDispatch()
  const requests = useSelector((store)=>store.request)
  const recievedRequest = requests 

  
  const fetchrequest = async()=>{
    try {
     
    const res =   await axios.get(baseurl+"user/requests/recieved",{
        withCredentials:true
      })
      console.log(res.data.data)
      dispatch(addRequest(res.data.data))
      
    } catch (error) {
      console.log(error)
      
    }
  }


useEffect(()=>{
  fetchrequest()
},[])
const handlereq = async (argument, targetId) => {
  try {
    const res = await axios.post(
      `${baseurl}review/${argument}/${targetId}`,
      {},
      { withCredentials: true }
    );
    dispatch(removeRequest(targetId)) // ✅ FIXED

    console.log(res.data.message);
  } catch (error) {
    console.log(error.response?.data?.message);
  }
};


if(!requests) return
if(recievedRequest.length ==0) return (<div> there are no requests</div>)
  return (
  
  <div className=" flex flex-col items-center my-10">
    <h1 className=" font-bold text-2xl "> Requests</h1>
    {
      recievedRequest.map((request,index)=>{
        const{firstName,lastName,_id}=request.senderId
        return (
  <div key={index} className="flex justify-center my-4">
    
    <div className="flex items-center justify-between gap-6 bg-base-200 p-4 rounded-xl shadow-md w-[500px]">

      {/* LEFT: User info */}
      <div className="flex flex-col">
        <h2 className="text-lg font-semibold">
          {firstName} {lastName}
        </h2>
      </div>

      {/* RIGHT: Buttons */}
      <div className="flex gap-4">
        <button className="btn bg-pink-500 text-black hover:bg-pink-300" onClick={()=>{
        
          handlereq("accepted",request._id)
        }}>
          Accept
        </button>
        <button className="btn bg-gray-300 text-black hover:bg-gray-200" onClick={()=>{
          handlereq("rejected",request._id)
        }}>
          Reject
        </button>
      </div>

    </div>

  </div>
)
      })
    }





  </div>
)
  
  
}

export default Request
