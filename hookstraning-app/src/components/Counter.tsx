import { useReducer } from "react";

const initialState = {count:0};

type Action = {type : "INC"} |{type : "DEC"} | {type:"RESET"}; 

function counterReducer(state: typeof initialState , action:Action){
    switch (action.type){
        case "INC":
        return {count: state.count + 1};

        case "DEC":
        return {count:state.count -1};

        case "RESET":
        return {count: 0};

        default:
            return state;
    }
}


function Counter(){
    const[state , dispatch] = useReducer(counterReducer , initialState);
    return (
        <div>
            <h2>Count:{state.count}</h2>

            <button onClick={()=> dispatch({type:"INC"})}> + </button>
            <button onClick={()=> dispatch({type:"DEC"})}> - </button>
            <button onClick={()=> dispatch({type:"RESET"})}>Reset</button>
        </div>
    );
}


export default Counter;