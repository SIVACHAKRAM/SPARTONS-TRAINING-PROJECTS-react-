import { useContext } from "react";
import { CartContext } from "../context/cartContext";

function CartComponent (){
    const CartCtx = useContext(CartContext);
    if(!CartCtx) return null;
    

    return(
        <div>
            <h3>Cart Items:{CartCtx.cart.length}</h3>
            <button onClick={()=> CartCtx.dispatch({type:"CLEAR"})}>Clear Cart</button>
        </div>
    );
}

export default CartComponent;