import { useMemo , useState } from "react";


function Calculations(num: number){
    console.log("Calculating the value");
    for (let i =0; i< 2000000000;i++)
        return num * 10;
}

function UseMemoExample (){
    const [count , setCount] = useState(0);
    const [text , setText] = useState("");

    const expensiveResult = useMemo(()=>{
        return Calculations (count);
    },[count]);

    return(
        <div>
            <input
            type="text"
            value={text}
            placeholder = "Type Something"
            onChange = {(e)=>setText(e.target.value)}
            />
        

            <p>Results:{expensiveResult}</p>
            <button onClick={()=>setCount(count + 1)}>+</button>


            <p>Count : {count}</p>
        </div>
    );
}

export default UseMemoExample;