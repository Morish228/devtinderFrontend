import React, { useState } from 'react';
import axios from "axios"
import { useDispatch } from 'react-redux';
import{addUser} from './features/counter/Userslice'
import { useNavigate } from 'react-router-dom';
import { baseurl } from './utils/constants';
const Login = () => {
  const [emailId, setEmail] = useState("dolan@gmail.com");
  const [password, setPassword] = useState("Donald123@");
  const [error,setError] = useState("")
 const dispatch = useDispatch()
 const Navigate = useNavigate();
  const handleSubmit =async (e) => {
    

       e.preventDefault()
    console.log("clicked")
    // basic validation
    if (!emailId|| !password) {
      alert("Please fill all fields");
      return
    }
    try{


   const res = await axios.post(`${baseurl}login`,{
      emailId,
      password
    },{
      withCredentials:true
    }) 
  
    console.log(res)
    dispatch(addUser(res.data)) 
    // dispatching the action to store data in the store
    Navigate("/")
   
    } catch (e) {
      console.log(e);
      console.log(e.response)
      console.log(e.response.data)
     setError(e.response?.data?.message)
    }

    // TODO: call backend API here
  };

  return (
    <div className="flex justify-center my-10">
      <form onSubmit={handleSubmit} className="card bg-base-200 w-96 shadow-sm">
        <div className="card-body">
          <h2 className="card-title justify-center">Login</h2>

          <div className="py-4">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Email</legend>
              <input
                type="email"
                className="input input-bordered w-full"
                placeholder="Enter your email"
                value={emailId}
                onChange={(e) => setEmail(e.target.value)}
              />
            </fieldset>

            <fieldset className="fieldset mt-4">
              <legend className="fieldset-legend">Password</legend>
              <input
                type="password"
                className="input input-bordered w-full"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </fieldset>
            <div>  {error} </div>
          </div>

          <div className="card-actions justify-center">
            <button type="submit" className="btn btn-primary w-full">
              Login
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;