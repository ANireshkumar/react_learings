import { use, useReducer } from "react";

const initaialState = {
    count: 0
}

const reducer = (state, action) => {
if(action.type === "INCREMENT"){
    return {count: state.count + 1};
}

return state;
}
const UseReduce = () => {
    const [state,dispatch] = useReducer(reducer, initaialState);
const handleIncrease = () =>{
    setCount(count + 1);
}

  return (
    <>
    <p>This is useReducer component single state</p>
    <h1>count:{state.count}</h1>
    <button onClick={()=>dispatch({type:"INCREMENT"})}>Increase</button>
    </>
  )
}

export default UseReduce