import React, { useReducer } from 'react'

function UseReducer() {
    function reducerFunction(state , action){
        switch(action.type){
            case "increment": return state+1;
            case "decrement": return state-1;
            case "reset": return 0;
            default:return state;
               
        }
    }
    const [count , dispatch]=useReducer(reducerFunction , 0)

  return (
    <>
    <h1>{count}</h1>
    <div>
        <button onClick={()=>dispatch({type:"increment"})}>Increment</button>
        <button onClick={()=>dispatch({type:"decrement"})}>Decrement</button>
        <button onClick={()=>dispatch({type:"reset"})}>Reset</button>
    
    </div></>
    
  )
}

export default UseReducer