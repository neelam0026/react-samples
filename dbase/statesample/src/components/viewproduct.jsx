import axios from "axios"
import { useState } from "react"

export default function Viewproduct(props)
{
    let [productname,setProductname]=useState("")
    let [products,setProducts]=useState([])

    let [isAvailable,setIsavailable]=useState(false)
    const changeProduct=(evt)=>
    {
        setProductname(evt.target.value)
    }

    const findData=()=>
    {

        localStorage.setItem("productkey",productname)
        sessionStorage.setItem("userlogged","Mary")

         console.log(productname)
        axios.get("http://localhost:9005/api/product/viewbyname/"+productname)
        .then(
                (res)=>
                {
                   setIsavailable(true)
                        setProducts(res.data)
                }
        )
        .catch(
            (err)=>
            {
                console.log(err)
            }

        )

    }
     
    return(

        
        <section>
        <input type="text" placeholder="enter productname" value={productname} onChange={changeProduct}></input>
       
       {productname}
        <button onClick={findData}>Search</button>    
    <h1> List of Products </h1>
    
    {
     isAvailable ?
  
        products.map(
                (product)=>
                (
                    <h3>{product.productname} : {product.price}</h3>
                )
        )
    
        :
        <h3> Enter Productname to search </h3>
    
    }

        </section>
    )
}