import Addproduct from "./addproduct";
import Viewproduct from "./viewproduct";
import "./dashboard.css"
import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./productcard";

export default function Dashboard()
{

let [products,setProducts]=useState([])
 
useEffect(
  ()=>{
   axios.get("http://localhost:9005/api/product")
      .then(
        (res)=>
          {
            setProducts(res.data)
            console.log(res.data)
          }
      )
      .catch(
        (err)=>console.log(err)
      )

  },[]

)

const deleteProductEvt = (data)=>
{
  //data - productid from productcard child component
  console.log(data)

  axios.delete(`http://localhost:9005/api/product/delete/${parseInt(data)}`)
  .then(
      (res)=>
      {
        setProducts(products.filter( (product)=>product.productid!=data))
        console.log(res.data)

      }
  )
  .catch(
    (err)=>console.log(err.response.data)
  )
}

    return(
        <div className="clsdashboard">
       <h1> Product Details </h1>
            <section className="clsview">
          
{
  products.map(
      (product)=>
      (
        <ProductCard key={product.productid} product={product} deleteData={deleteProductEvt}/>
      )
  )
}

             </section>


        </div>
    )
}