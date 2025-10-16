import { useEffect, useState } from "react"
import axios from "axios"

export default function Searchproduct ()
{
    let [productname,setProductname]=useState("")
    let [products,setProducts]=useState([])
        let [filteredproducts,setFilterProducts]=useState([])

    let [isAvailable,setIsavailable]=useState(false)

    const changeProduct=(evt)=>
    {
     setProductname(evt.target.value)

    setFilterProducts(products.filter((product)=>product.productname.includes(productname)) )
    }

   useEffect(
        ()=>
        {
          
        axios.get("http://localhost:9005/api/product")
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
        },[])

     
    return(

        
        <section>
        <input type="text" placeholder="enter productname" value={productname} onChange={changeProduct}></input>
       
       {productname}
      
    <h1> List of Products </h1>
    
    {
     
  
        filteredproducts.map(
                (product)=>
                (
                    <h3>{product.productname} : {product.price}</h3>
                )
        )
    
         
    
    }

        </section>
    )
}


