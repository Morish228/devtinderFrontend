import Navbar from "./Navbar"
import {BrowserRouter}from "react-router-dom";
import { Routes ,Route} from "react-router";
import Body from "./Body";
import Login from "./Login";
import Profile from "./Profile";
import {Provider} from "react-redux"
import appStore from "./utils/appStore";
import {Feed} from "./Feed";
import Connections from "./Connections";
import Request from "./Request"

function App() {

// provide the create store to the root of app
// access of store to whole app
// central store consist of slices
// different type of slices that we make


  return (
    <>
    
    <Provider store = {appStore}>
    <BrowserRouter basename="/">
     <Routes>
      <Route path = "/" element = {<Body/>}>
         <Route path = "login" element={<Login></Login>}> </Route>
         <Route path = "/" element= {<Feed></Feed>} > </Route>
         <Route path = "/connections" element = {<Connections></Connections>}> </Route>
         <Route path = "profile" element={<Profile></Profile>}> </Route>
         <Route path = "/request" element= {<Request></Request>}></Route>
      
      
      </Route>
      
    </Routes>
    </BrowserRouter>
    
</Provider>
    </>
  )
}

export default App
