 import React from 'react'

 export const Animation = () => {
   const [data, setData] = React.useState("")
   const [show, Setshow] = React.useState(false)
   return (
     <div>
  <input type= {show ? "text":
  
  
   "password"} value={data} placeholder='enter your password' onChange={(e)=>setData(e.target.value)} />
  <button onClick={()=>Setshow(!show)}>{show? "hide password" : "show pasword"} </button>
     </div>
   )
 }
export default Animation