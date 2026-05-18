import React from "react";

type ChildBProps = {
    onClick:()=> void;

};

function ChildB({onClick}:ChildBProps){
    console.log("Child Rendered");

    return(
        <button onClick={onClick}>Click Child</button>
    );
}

const Child = React.memo(ChildB);
export default Child;