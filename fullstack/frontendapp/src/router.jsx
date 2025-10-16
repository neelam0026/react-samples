 
import Dashboard from "./dashboard";
import Header from "./header";
import Home from "./home";
import Login from "./login";
import { ProtectRoute } from "./protectroute";
import Register from "./register";
import { BrowserRouter,Routes,Route } from "react-router-dom";
export default function Allroutes()
{

    return(
    <div>
       
  <BrowserRouter>
 


        <Routes>

      
           <Route exact path="/"  element={<Home/>}></Route>
            
           <Route  path="/login"  element={<Login/>}></Route>

           <Route path="/register" element={<Register/>}></Route>

           
           
         <Route  path="/dashboard"  element={
                                            <ProtectRoute>
                                                 <Dashboard/>
                                            </ProtectRoute>

                                            }>
         

           </Route> 
           
      

 

        </Routes>
  
  
  
  
  </BrowserRouter>
  </div>
)
}