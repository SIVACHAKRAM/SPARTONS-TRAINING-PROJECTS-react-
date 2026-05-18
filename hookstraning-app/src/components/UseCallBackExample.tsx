import { useState , useCallback } from "react";
import Child from "./ChildB";               

function Parent(){
    const [count , setCount] = useState(0);

    const handleClick = useCallback(()=>{
        console.log("Child Button clicked");
    } , []);

    return(
        <div>
            <button onClick={()=>setCount(count + 1)}>Increment Parent</button>
            <Child onClick={handleClick}/>
        </div>
    );
}

export default Parent;