
import "./dashboard.css"
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom'

export default function Dashboard()
{

    let useremail=sessionStorage.getItem("useremail")

let [customers,setCustomers]=useState([])
  const navigate=useNavigate()

useEffect(
  ()=>{
   axios.get("http://localhost:9999/customer/api/v1/view",

   )
      .then(
        (res)=>
          {
            setCustomers(res.data)
            console.log(res.data)
          }
      )
      .catch(
        (err)=>console.log(err)
      )

  },[]

)

const signOut=()=>
{
    sessionStorage.clear();
   navigate("/login")
}

 

    return(
<div className="clsdashboard">
       <h1> customer Details </h1>
     <h3>  Welcome  {useremail} </h3>
            <section className="clsview">
          
        {
            customers.map(
         (customer)=>
        (
            <li> {customer.acccountNumber} : {customer.customerName} </li>
        )
        )
        }
        <button onClick={signOut}>SignOut</button>

             </section>


        </div>
    )
}