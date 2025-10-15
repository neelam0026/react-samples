import "./food.css"
export default function Food(props)
{
const display=()=>alert(props.itemname)
    return(
        <div className="clsfood">
               <h1> I am Food </h1>
               <div>
                      <img src={props.url} alt="image not found"/>
                      <h4>{props.itemname}</h4>
                     </div>
                     <button onClick={display}>Click</button>
        </div>
    )
}