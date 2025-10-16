import { useState } from "react"
import "./addproduct.css"
import axios from "axios"

export default function Addproduct(props)
{

    let [product,setProduct]=useState({"productname":"","price":0})

    const changeData=(evt)=>
{
      setProduct(
        {
        ...product,
        [evt.target.name]:evt.target.value 
        }
    )
}

const addProductEvt =()=>
{
        console.log(product)

    axios.post("http://localhost:9005/api/product/addproduct",product)
        .then(
                (res)=>
                {
                    console.log("Created")
                    console.log(res.data)
                }
        )
        .catch(
            (err)=>console.log(err)
        )

   
}
    return(
        <section className="clsadd">
                  <h3> Add Product Form </h3>
 <section className="clsform">
  
  <input type="text" name="productname" value={product.productname} 
                placeholder="Enter product name"
                onChange={changeData}
                />
       <input type="number" name="price" value={product.price} 
                placeholder="Enter price"
                onChange={changeData}
                />           
</section>
                <button onClick={addProductEvt}>Add Product</button>
        </section>
    )
}