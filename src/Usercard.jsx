import React from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'

import { removefeed } from './features/counter/Feedslice'
import { baseurl } from './utils/constants'

const Usercard = ({ user }) => {
  const { firstName, lastName, age, skills, gender, avatarUrl, _id } = user;

  const dispatch = useDispatch()

  const handleit = async (status,targetId)=>{
    try {
      await axios.post(
        `${baseurl}send/${status}/${targetId}`,
        {},
        {withCredentials:true}
      )
      dispatch(removefeed(_id))
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="w-80">
      <div className="card bg-black text-white shadow-2xl 
                      border border-pink-500/30 rounded-2xl overflow-hidden 
                      hover:scale-105 transition-all duration-300">

        <figure className="h-52">
          <img
            src={avatarUrl || "https://i.pravatar.cc/300"}
            alt="user"
            className="w-full h-full object-cover"
          />
        </figure>

        <div className="card-body">

          <div>
            <h2 className="card-title text-pink-400 text-xl font-bold">
              {firstName} {lastName}
            </h2>

            <p className="text-gray-400 capitalize">
              {gender}
            </p>

            <p className="mt-2 text-gray-300 text-sm">
              <span className="text-pink-400 font-semibold">Skills:</span>{" "}
              {Array.isArray(skills) ? skills.join(", ") : skills}
            </p>
          </div>

          <div className="flex justify-between items-center mt-4">
            <span className="badge bg-pink-500 text-black p-3">
              Age: {age}
            </span>

            <button className="btn btn-outline btn-sm border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-black">
              View
            </button>
          </div>

          <div className="flex justify-between mt-5 gap-4">
            <button 
              className="btn flex-1 bg-gray-700 hover:bg-gray-500 text-white"
              onClick={()=>{handleit("ignore",_id)}}
            >
              Ignore
            </button>

            <button 
              className="btn flex-1 bg-pink-500 hover:bg-pink-400 text-black"
              onClick={()=>{handleit("like",_id)}}
            >
              Like
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Usercard