import { useEffect, useState } from "react";
const Button =()=>{

    const [count,setCount]=useState(0);
    useEffect(()=>{
        console.log("compunted");
    },[])

    return(<div>
        <h1>Count:{count}</h1>
        <button onClick={()=>setCount(count+1)}>Increment</button>
        <button onClick={()=>setCount(count-1)}>decrement</button>
        <button onClick={()=>setCount(0)}>reset</button>
    </div>)
}
export default Button;