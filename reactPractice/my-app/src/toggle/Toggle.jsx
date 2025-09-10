import React, { useState } from 'react'
const Toggle = () => {
    const [isOn , setisOn] = useState(false);
    const style={
        padding:"1rem",
        border:"none",
        backgroundColor:isOn?"green":"black",
        color:"white"
    }
  return (
    <div className="toggle">
        {/* <input type="checkbox"></input>
        <span id="toggle-rounder"></span> */}
        <button style={style} onClick={()=>setisOn(!isOn)}>{isOn?"ON":"OFF"}</button>
    </div>
  )
}

export default Toggle