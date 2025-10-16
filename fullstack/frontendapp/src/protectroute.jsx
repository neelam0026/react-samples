import Login from "./login"



export function ProtectRoute({children})
{

      let token=sessionStorage.getItem("mytoken")

      if (token==null)
        return(<Login/>)
      else
      return children

}