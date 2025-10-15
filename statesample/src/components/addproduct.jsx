import { useState } from "react"
import "./addproduct.css"

export default function Addproduct(props)
{

    let [product,setProduct]=useState({"productid":0,"productname":"","price":0})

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
    //parent's event handler (addEvent)
    props.productdata(product)
 //   console.log(product)
}
    return(
        <section className="clsadd">
                  <h3> Add Product Form </h3>
 <section className="clsform">
    <input type="number" name="productid" value={product.productid} 
                placeholder="Enter id"
                onChange={changeData}
                />
  <input type="text" name="productname" value={product.productname} 
                placeholder="Enter name"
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