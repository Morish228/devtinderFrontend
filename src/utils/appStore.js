import {configureStore} from "@reduxjs/toolkit"
import userReducer from'../features/counter/Userslice'
import feedReducer from'../features/counter/Feedslice'
import connectionReducer from "../features/counter/Connectionslice"
import requestReducer from "../features/Requestslice"
const appStore = configureStore({

    reducer:{ // this is an reducer object that collect multiple reducer functions 
        user:userReducer,
        feed:feedReducer,
        connection:connectionReducer,
        request:requestReducer

    },
})
export default appStore