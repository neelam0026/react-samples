
export default function Products()
{

  let items=["Tshirts","Skirts","Jeans"]

  return(
    <div>
        <ul>
              {items.map( (item)=>
                    <li>{item}</li>
                )
            }
        </ul>


    </div>
  )



}
