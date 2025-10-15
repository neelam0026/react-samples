import { useState } from "react"

export default function Person()
{
let [userdetail,setUserdetail]=useState({"userid":0,"username":""})

const changeid=(evt)=>
{
    setUserdetail(
        {
        ...userdetail,
        userid:evt.target.value 
        }
    )
}

const changeName=(evt)=>
{
    setUserdetail(
        {
        ...userdetail,
        username:evt.target.value 
        }
    )
}

const changeData=(evt)=>
{
      setUserdetail(
        {
        ...userdetail,
        [evt.target.name]:evt.target.value 
        }
    )
}
const display= ()=>
{
    console.log(userdetail)
}
    return(
        <div>
            <h1> Id {userdetail.userid}</h1>
            <h3> Welcome {userdetail.username} </h3>
    <input type="number" name="userid" value={userdetail.userid} 
                placeholder="Enter id"
                onChange={changeData}
                />
  <input type="text" name="username" value={userdetail.username} 
                placeholder="Enter name"
                onChange={changeData}
                />
                <button onClick={display}>Show</button>

        </div>
    )
}