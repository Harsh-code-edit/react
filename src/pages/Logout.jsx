import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Logout() {
          const navigate = useNavigate()
          
          function logout(){
            localStorage.removeItem("auth")
            setTimeout(()=> {
                navigate("/login")
            },2000)
          }
   
  useEffect(()=>{
    logout()
  },[])


  return (
    <div>
    </div>
  )
}
