
import './App.css'
import Addproduct from './components/addproduct';

import Dashboard from './components/dashboard';
import Searchproduct from './components/searchproduct';
import Viewproduct from './components/viewproduct';

function App() {

  let product=localStorage.getItem("productkey")
   
  return (
    <>
       {/* <Addproduct/> */}
       {/* <Dashboard/> */}
       <Viewproduct/>
       Product in App component {product}
       {/* <Searchproduct/> */}
    </>
  )
}

export default App
