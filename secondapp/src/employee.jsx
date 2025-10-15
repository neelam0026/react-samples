import "./employee.css"
export default function Employee(props)
{
    // props.ename="Paul"

    return(
        <div className="clsemployee">
            <h3> EMPLOYEE </h3>
            <h3> I am a Employee</h3>
       <ul>
    <li>   My name is {props.ename}</li> 
    <li>    Belongs to {props.cname}</li> 
             </ul>
        </div>
    )
}