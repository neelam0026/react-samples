import Food from "./food"
import "./fooditems.css"
export default function FoodItems()
{
   let itemname="limetea"

 let fooditems=[
                {   
                    "id":10,
                    "itemname":"Limetea",
                    "url":"./src/assets/images/limetea.jpg"
                },
                   {   
                    "id":20,
                    "itemname":"Hotchoco",
                    "url":"./src/assets/images/hotchoco.jpg"
                },
                   {   
                    "id":30,
                    "itemname":"Blacktea",
                    "url":"./src/assets/images/blacktea.jpg"
                }

 ]

return(
  <div>
   <div className="clsdisplay">
  {
    fooditems.map( (fooditem)=>
                    (
                <Food itemname={fooditem.itemname} url={fooditem.url} />    
                  )
             )
  } 
 
  </div>  

{/* <Food itemname={itemname}/> */}





  </div>





)


}