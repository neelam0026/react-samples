import './login.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Login()
{
    const[customer,setCustomer]=useState( {"emailId":"" , "password":""})
    const navigate=useNavigate()
    const [error,setError]=useState("")
    
    const handleInput=(event)=>{
        const{name,value} =event.target
        setCustomer(
            {
                ...customer  ,  // keet the other form data as it is
                [name] : value // change value of only the current text box with this name 
            }
        );
    }

    const validate=()=>{
       console.log(customer)
      setError("")
       axios.post("http://localhost:9999/authorize/api/login",customer)
            .then(
                (res)=>
                {
                   
                    console.log("Data from backend api is " )
                    console.log(res)

                    sessionStorage.setItem("useremail",customer.emailId)
                    sessionStorage.setItem("mytoken",res.data.token)
                    navigate("/dashboard")
                }
            )
            .catch(
                (err)=>
                    {
                        console.log("Error occured" )
                            console.log(err)
                            if(err.status=== 403 )
                                setError("Invalid username /password")
                    }
                //  if(err.)
            )
        
        }



    
    return(
                <div>



                 <div className="clsregister">
                <h1> Login </h1>
            <label>
                Enter username
            <input type="text" name="emailId" value={customer.emailId} onChange={handleInput}  />

            </label>
        <label>
            Enter Password
            <input type="password" name="password" value={customer.password} onChange={handleInput} />
        </label>
         <span>{error}</span>
        <button onClick={validate}>Login </button>
        </div>
        </div>
    )
}