
import './App.css'
import Products from './products'
import FoodItems from './fooditems'
import Dashboard from './dashboard'
import Employee from './employee'

function App() {

    let items=["Tshirts","Skirts","Jeans"]
    let companyname="REA"
    let employeename="Mary"
  return (
    <div className='clsapp'>
    {/* <h1> ABC Marketting</h1>
    {/* <Products/>
    <FoodItems/> 
     <Dashboard company={companyname}/>
    <Employee ename={employeename} cname={companyname}/>
*/}

   <FoodItems/>
</div>
   
  )
}

export default App
