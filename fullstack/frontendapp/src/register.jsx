import { useState } from 'react'
import './register.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Register()
{
     const navigate=useNavigate()

  
    const[customer,setCustomer]=useState( {"emailId":" " , "password":""})
    
    const handleInput=(event)=>{
        const{name,value} =event.target
        setCustomer(
            {
                ...customer  ,  // keet the other form data as it is
                [name] : value // change value of only the current text box with this name 
            }
        );
    }

    const signIn=( )=>{
     
       axios.post("http://localhost:9999/authorize/api/register",customer)
            .then(
                (res)=>
                {
                    console.log("Successfully registerd ")
                    console.log("Data from backend api is " + res)
                        navigate("/")
                }
            )
            .catch(
                (err)=>console.log("Error occured" + err)
            )
        
        }



    
    return(
        <div>
                 <div className="clsregister">
                <h1> Register </h1>
            <label>
                Enter username
            <input type="text" name="emailId" value={customer.emailId} onChange={handleInput}  />

            </label>
        <label>
            Enter Password
            <input type="password" name="password" value={customer.password} onChange={handleInput} />
        </label>
        <button onClick={signIn}>Add User</button>
        </div>
        </div>
    )

}