import React, { useState, useEffect } from 'react';
import axios from "axios";
import { useDispatch, useSelector } from 'react-redux';
import { addUser } from './features/counter/Userslice';
import { baseurl } from "./utils/constants";
import Usercard from './Usercard';

const Profile = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();

  const [emailId, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [firstName, setfirstName] = useState("");
  const [lastName, setlastName] = useState("");
  const [gender, setGender] = useState("");
  const [skills, setSkills] = useState([]);
  const [avatarUrl, setAvatarurl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user?.data) {
      setEmail(user.data.emailId || "");
      setAge(user.data.age || "");
      setfirstName(user.data.firstName || "");
      setlastName(user.data.lastName || "");
      setGender(user.data.gender || "");
      setSkills(user.data.skills || []);
      setAvatarurl(user.data.avatarUrl || "");
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      console.log("Redux updated user:", user);
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.patch(
        `${baseurl}profile`,
        {
          password,
          age,
          firstName,
          gender,
          skills,
          avatarUrl
        },
        { withCredentials: true }
      );
      setError("");
      dispatch(addUser(res.data));
    } catch (e) {
      setError(e.response?.data?.message);
    }
  };

  return (
    <div className="flex justify-center my-10">
      <div className="flex gap-10 w-[70%] items-stretch">

        {/* LEFT: FORM */}
        <form
          onSubmit={handleSubmit}
          className="card w-1/2 shadow-2xl rounded-2xl 
                     bg-gradient-to-br from-black via-gray-900 to-black 
                     text-white border border-pink-500/30"
        >
          <div className="card-body">
            <h2 className="card-title justify-center text-2xl font-bold text-pink-400">
              Edit Your Profile
            </h2>

            <div className="py-4 space-y-4">

              <fieldset className="fieldset">
                <legend className="fieldset-legend text-pink-400">Email</legend>
                <p className="text-gray-300">{emailId}</p>
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend text-pink-400">Password</legend>
                <input
                  type="password"
                  className="input w-full bg-black/60 border border-pink-500/40 text-white placeholder-gray-400 focus:ring-2 focus:ring-pink-500"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend text-pink-400">Age</legend>
                <input
                  type="number"
                  className="input w-full bg-black/60 border border-pink-500/40 text-white focus:ring-2 focus:ring-pink-500"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend text-pink-400">Gender</legend>
                <input
                  type="text"
                  className="input w-full bg-black/60 border border-pink-500/40 text-white focus:ring-2 focus:ring-pink-500"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend text-pink-400">First Name</legend>
                <input
                  type="text"
                  className="input w-full bg-black/60 border border-pink-500/40 text-white focus:ring-2 focus:ring-pink-500"
                  value={firstName}
                  onChange={(e) => setfirstName(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend text-pink-400">Last Name</legend>
                <input
                  type="text"
                  className="input w-full bg-black/60 border border-pink-500/40 text-white focus:ring-2 focus:ring-pink-500"
                  value={lastName}
                  onChange={(e) => setlastName(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend text-pink-400">Skills</legend>
                <input
                  type="text"
                  className="input w-full bg-black/60 border border-pink-500/40 text-white focus:ring-2 focus:ring-pink-500"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend text-pink-400">Profile URL</legend>
                <input
                  type="text"
                  className="input w-full bg-black/60 border border-pink-500/40 text-white focus:ring-2 focus:ring-pink-500"
                  value={avatarUrl}
                  onChange={(e) => setAvatarurl(e.target.value)}
                />
              </fieldset>

              <div className="text-pink-400 text-sm">{error}</div>
            </div>

            <div className="card-actions justify-center">
              <button
                type="submit"
                className="btn w-full bg-pink-500 text-black font-semibold hover:bg-pink-400 border-none shadow-lg"
              >
                Save Profile
              </button>
            </div>
          </div>
        </form>

        {/* RIGHT: USER CARD */}
        <div className="w-1/2 flex justify-center">
          <Usercard
            user={{
              firstName,
              lastName,
              age,
              skills,
              avatarUrl,
              gender,
            }}
          />
        </div>

      </div>
    </div>
  );
};

export default Profile;