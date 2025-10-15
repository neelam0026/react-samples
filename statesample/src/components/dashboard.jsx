import Addproduct from "./addproduct";
import Viewproduct from "./viewproduct";
import "./dashboard.css"
import { useState } from "react";

export default function Dashboard()
{

let [products,setProducts]=useState([])
const addEvent=(data)=>
{
  console.log("Inside Dashboard")
  console.log(data)
  setProducts([
    ...products,
    data
  ])
}

    return(
        <div className="clsdashboard">
            <section>
            <Addproduct productdata={addEvent}/> 
            </section>
            <section>
            <Viewproduct productlist={products}/>
             </section>


        </div>
    )
}