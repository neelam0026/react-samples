import { useState } from "react"

export default function Employee()
{

    let [uname,setUname]=useState("")

 const changeName=(evt)=>
        {
            //state change , trigger re render
            setUname(evt.target.value)
         //   console.log(evt.target.value)
        }

    return(
        <section>
                <h3> Employee Registration form</h3>

    <div>

           <h2>  Welcome {uname} </h2>  
    <input type="text" name="username" value={uname} 
                placeholder="Enter name"
                onChange={changeName}
                />

         
    </div>


        </section>
    )
}