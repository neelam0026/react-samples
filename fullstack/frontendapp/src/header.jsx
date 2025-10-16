
import {Link} from 'react-router-dom';
import "./header.css"

export default function Header()
{
    return(
       <div className='clsheader'>

 
<span>
    <Link to="/login">Login</Link>
</span>

<span>
    <Link to="/">Home </Link>
</span>
 
 <span>
       <Link to="/register">Register</Link>
       </span>
       
              </div>


    )
}