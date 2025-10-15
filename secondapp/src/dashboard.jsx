import "./dashboard.css"

export default function Dashboard({company})
{

    function show()
    {
        alert("Welcome")
    }
    let logoff= ()=>alert("thank you")

    return(
        <div className="clsdashboard">
        <h3> DASHBOARD</h3>
        <h3> Employee belongs to {company} </h3>
        <button onClick={show}>SignIn</button>
        <button onClick={logoff}>SignOut</button>
        <button onClick={ ()=> alert("Hello")}>Call me</button>
        </div>
    )
}