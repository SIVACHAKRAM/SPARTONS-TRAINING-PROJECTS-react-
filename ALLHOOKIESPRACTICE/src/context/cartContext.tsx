import { createContext , useReducer } from "react";

type  CartItems = {
    id:number;
    name:string;
}

type Action = |{type : "ADD"; payload:CartItems} | {type : "CLEAR"};

function cartReducer(state: CartItems[],action:Action){
    switch (action.type){
        case "ADD":
            return[...state,action.payload];
        case "CLEAR":
            return[];
        default :
            return state;
    }
}

export const CartContext = createContext<{
    cart: CartItems[];
    dispatch: React.Dispatch<Action>;
}| null>(null);


export function CartProvider({children}: {children:React.ReactNode}){
    
    const [cart,dispatch] = useReducer(cartReducer,[]);

    return(
        <CartContext.Provider value={{cart , dispatch}}>
            {children}
        </CartContext.Provider>
    );
}
export default CartProvider;