import { use, useReducer } from "react";

const initaialState = {
    count: 0,
    history: []
}

const reducer = (state, action) => {
switch(action.type) {
    case "INCREMENT":
        return {count: state.count + 1,
        history: [...state.history, state.count]
        };
    case "DECREMENT":
        return {count: state.count - 1,
        history: [...state.history, state.count]
        };
        case "RESET":
            return{count:0,
            history: [...state.history, state.count]
            };
    default:
        return state;
}


return state;
}
const UseReduceradded = () => {
    const [state,dispatch] = useReducer(reducer, initaialState);
const handleIncrease = () =>{
    setCount(count + 1);
}

  return (
    <>
    <p>This is useReducer component single state</p>
    <h1>count:{state.count}</h1>
    <button onClick={()=>dispatch({type:"INCREMENT"})}>Increase</button>
    <button onClick={()=>dispatch({type:"DECREMENT"})}>Decrease</button>
    <button onClick={()=>dispatch({type:"RESET"})}>Reset</button>

    <h2>History</h2>


    {
        state.history.join(",")
    }
    <p>other example</p>
    <ul>
        {state.history.map((item,index)=>(
            <li key={index}>{item}</li>
        ))}
    </ul>


    </>
  )
}

export default UseReduceradded  