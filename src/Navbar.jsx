import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { baseurl } from './utils/constants';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { removeUser } from './features/counter/Userslice';
const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector((store) => store.user);
  
  const handleLogout = async()=>{
    try {
      console.log("e")
   const res =  await axios.post(baseurl+"logout",{},{withCredentials:true})
    dispatch(removeUser())
    return navigate("/login")
  

  }
     catch (error) { 
      
    }
   

  }

  // navbar is reading the store
  // data login se arha hai butnavar refresh hora 
  //store magic 
  return (
    <div className="navbar bg-base-200 px-4">
      
      {/* Left side */}
      <div className="flex-1">
        <Link to= "/" className="btn btn-ghost text-xl">DevTinder</Link>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">

        <input
          type="text"
          placeholder="Search"
          className="input input-bordered w-24 md:w-auto"
        />

        {/* Show user name */}
        {user && (
          <h2 className="text-sm font-medium mr-10">
            Welcome, {user.data.firstName}
          </h2>
        )}

        {/* Avatar + Dropdown */}
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              {user && (
                <img
                  alt="user"
                  src={user.data.avatarUrl}
                />
              )}
            </div>
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            <li>
              <Link to = "/profile" className="justify-between">
                Profile
                <span className="badge">New</span>
              </Link>
            </li>
            <Link to = "/connections"> connections</Link>
            <li><button onClick={handleLogout}>Logout</button></li>
          </ul>
        </div>
         <div >
          <Link to = "/request"> request </Link>
         </div>
      </div>
    </div>
  );
};

export default Navbar;