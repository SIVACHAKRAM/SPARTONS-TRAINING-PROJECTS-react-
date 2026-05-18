import { useState } from "react";
import ChildAMemo from "./ChildAMemo";

function ReactMemoParent(){
    const [count , setCount] = useState(0);
    return(
        <div>
        <button onClick={()=> setCount(count + 1)}> + </button>
        <ChildAMemo name="Siva Chakram"/>
        </div>
    );
}

export default ReactMemoParent;