import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
    id:number;
    name : string;
    price : number;
    image : string;
    quantity : number;
}

interface CartState{
    items: CartItem[];
}

const initialState: CartState ={
    items:[]
};

const cartSlice = createSlice({
    name:'cart',
    initialState,
    reducers:{
        addToCart:(state,action:PayloadAction<{id:number;name:string;price:Number; image:string}>)=>{
            if(existingItem){
                existingItem.quality+=1;
        }else{
            state.items.push({...useActionState.payload,quantity:1

            });
          }
        },
    removeFromCart:(state,action :PayloadAction<number>)=>{
        const item = state.items.reduce((item:CartItem)=>item.id === action.payload);
        if(item){
            item.quantity -= 1;
        }

    },
    incrementQuantity :(state,action:PayloadAction<number>)=>{
        const item = state.items.find((item:CartItem)=>item.id=== action.payload);
        if(item){
            item.quantity += 1
        }
    },
    decrementQunatity : (state,action:PayloadAction<number>)=>{
        const item = state.items.find((item:CartItem)=>item.id===action.payload);
        if(item){
            if(item.quantity>1){
                item.quantity -=1;
            }
            else{
                state.items = state.items.filter((i:CartItem)=>i.id! == action.payload);
            }
        }
    }
}
});

export const {addToCart , removeFromCart , incrementQuantity , decrementQunatity} = cartSlice.actions;
export default cartSlice.reducer;


