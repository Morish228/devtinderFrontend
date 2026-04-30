import { createSlice } from "@reduxjs/toolkit";



export const userSlice = createSlice({
    // name of the state
    name: 'user',   // 🔹 used to create action types (e.g., "counter/increment")

    initialState :null,     // 🔹 (1) inital STATE is passed here

    reducers: {        // 🔹 (2) CASE HANDLERS (NOT separate reducers)

      addUser:(state,action)=>{
        return  action.payload
      },
      //  state is initial state
      // action is the data sent by user
      // whateever is returned it will be new value of stateee

      removeUser:(state,action)=>{
        return null
      },
      updateUser:(state,action)=>{

      }
    },
})


// 🔹 (3) ACTIONS (auto-created from reducers)
export const { addUser, removeUser, updateUser } = userSlice.actions


// 🔹 (4) REDUCER (ONE single reducer function)
export default userSlice.reducer