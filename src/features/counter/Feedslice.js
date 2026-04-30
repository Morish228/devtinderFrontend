import { createSlice } from "@reduxjs/toolkit"
export const Feedslice = createSlice({
    name:"feed",
    
        initialState:null,

    reducers:{
        addfeed:(state,action)=>{
            return action.payload
        },
        removefeed:(state,action)=>{
            const newarr = state.filter((x)=>{
                return x._id!=action.payload
            })
            return newarr
        }

    }

})
export const {addfeed,removefeed} = Feedslice.actions
export default Feedslice.reducer

// like krne pe 
// add sent a req to the other user 
// remove from feedd

// ignore krne pe remove from feed only 
