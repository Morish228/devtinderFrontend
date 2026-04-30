
import { createSlice } from "@reduxjs/toolkit"
 const connectionSlice = createSlice({
    name:"connection",
    initialState:[],
    reducers:{
        addConnection:(state,action)=>{
            return action.payload
        },
        deleteConnection:(state,action)=>{
            return null
        },
        removeConnection:(state,action)=>{
            const newArr = state.filter( 
                (x)=>{ return x._id != action.payload}
            )
            return newArr

        }

    }
})

export const {addConnection,deleteConnection,removeConnection} = connectionSlice.actions;
export default connectionSlice.reducer