import React, { useEffect } from 'react'
import axios from "axios"
import { useDispatch, useSelector } from "react-redux"

import { addfeed } from './features/counter/Feedslice'
import { baseurl } from "./utils/constants"
import Usercard from './Usercard'

export const Feed = () => {

  const feed = useSelector((store)=>store.feed)
  const dispatch = useDispatch()

  const getfeed = async()=>{
    try {
      if(feed && feed.length>0) return 
      const res = await axios.get(baseurl+"feed",{withCredentials:true})
      dispatch(addfeed(res.data.data))
    } catch (error) {}
  }

  useEffect(()=>{
    getfeed()
  },[])

  return (
    feed && (
      <div className="min-h-screen bg-black py-10 px-4">

        <h1 className="text-center text-3xl font-bold text-pink-500 mb-8">
          Discover
        </h1>

        <div className="flex flex-wrap justify-center gap-8">
          {
            feed.map((card,index)=>{
              return(
                <div key={index}>
                  <Usercard user={feed[index]} />
                </div>
              )
            })
          }
        </div>

      </div>
    )
  )
}