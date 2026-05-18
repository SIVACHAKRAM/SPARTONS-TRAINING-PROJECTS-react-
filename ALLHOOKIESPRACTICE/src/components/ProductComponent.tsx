import React from "react";

type ProductProps = {
    name:string;
    price:number;
    onAdd : ()=> void;
};

function ProductComponent({name,price,onAdd}:ProductProps){
    console.log("Products rendered",name);

    return(
        <div>
            <p>{name}</p>
            <p>{price}</p>
            <button onClick={onAdd}>Add to Cart</button>
        </div>
    );
}

const Products = React.memo(ProductComponent);
export default Products;