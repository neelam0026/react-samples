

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

    return(
        <div>
     <h1> THOUGHTWORKS VAPASI PROGRAM </h1>

        hi {username}
     {/* invoking function */}
      <h1>  Function call  {changeCase("sachin")} </h1>

         <h2> {45*60} </h2>
     </div>
    )
}