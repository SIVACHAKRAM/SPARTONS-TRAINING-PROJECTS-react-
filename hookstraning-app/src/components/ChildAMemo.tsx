import React  from "react";        

type ChildProps = {
    name:string;
};

function ChildAMemo({name}:ChildProps){
    console.log("child Rendered");
    return <p> Hello {name}</p>;
}

const Child = React.memo(ChildAMemo);

export default Child ;