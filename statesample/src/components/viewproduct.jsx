
export default function Viewproduct(props)
{

     
    return(
        <section>
    <h1> List of Products </h1>
    <ul>

    { 
      props.productlist.map( (product)=>
    (
        <li key={product.productid}>{product.productid} : {product.productname} : {product.price} </li>
    ))


    }


    </ul>

        </section>
    )
}