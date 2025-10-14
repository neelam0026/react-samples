import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Products from './products'
import FoodItems from './fooditems'

function App() {
  
  return (
    <div className='clsapp'>
    <h1> ABC Marketting</h1>
    {/* <Products/> */}
    <FoodItems/>
</div>
   
  )
}

export default App
