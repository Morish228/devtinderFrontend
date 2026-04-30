import { createSlice } from "@reduxjs/toolkit"

const Requestslice = createSlice({
    name:"request",
    initialState:[],
    reducers:{
        addRequest:(state,action)=>{
            return action.payload
        },
        removeRequest: (state, action) => {
  return state.filter(req => req._id !== action.payload)
}
    }
})
export const {addRequest,removeRequest} = Requestslice.actions
export default Requestslice.reducer