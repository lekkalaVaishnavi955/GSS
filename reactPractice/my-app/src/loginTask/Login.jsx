import React, { useState } from 'react'

const Login = () => {
    const [isLoggedIn  , setIsLoggedIn] = useState(false);
  return (
    <div>
        {!isLoggedIn&&<button onClick={()=>setIsLoggedIn(true)}>Login</button>}
        {isLoggedIn &&<button onClick={()=>setIsLoggedIn(false)}>LogOut</button>}
        <h1>{isLoggedIn?"Welcome" :"Please Login"}</h1>
    </div>
  )
}

export default Login