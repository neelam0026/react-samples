import "./productcard.css"
export default function ProductCard(props)
{

    const deleteEvt=()=>
    {
        props.deleteData(props.product.productid)
    }
    return(
        <div className="clscard">

            <h5>{props.product.productid}</h5>
            <h4>{props.product.productname}</h4>
            <h4>{props.product.productprice}</h4>

            <button onClick={deleteEvt}>Delete</button>
        </div>
    )
}