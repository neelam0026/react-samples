export default function Header()
{

    let companyname="Thoughtworks"

    function sayHello(day)
    {
        return day.toUpperCase()
    }

    let sayHellotwo = (dy)=>dy.toUpperCase()


    return(
        <div>
            <h3> I am header </h3>
            {companyname}

           { sayHellotwo("tuesday")}
        </div>
    )
}