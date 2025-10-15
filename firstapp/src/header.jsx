// to link jsx and css
import "./header.css"

export default function Header()
{
    let username="Mary";
 // definining function
    function changeCase(uname)
    {
        return uname.toUpperCase()
    }    

    // using lambda
    let changeCase1= (uname)=>uname.toUpperCase()
//    document.getElementById

    return(
        <div>
     <h1 id="myheader"> THOUGHTWORKS VAPASI PROGRAM </h1>

        hi {username}
     {/* invoking function */}
      <h3 className="clsforecolor">  Function call  {changeCase("sachin")} </h3>

         <h2 className="clsforecolor"> {45*60} </h2>
     </div>
    )
}