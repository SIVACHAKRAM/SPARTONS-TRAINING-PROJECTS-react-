import { useReducer } from "react";

/* ---------------- TYPES ---------------- */

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

/* ---------------- INITIAL STATE ---------------- */

const initialState: CartState = {
  items: []
};

/* ---------------- ACTION TYPES ---------------- */

type Action =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: number }
  | { type: "CLEAR_CART" };

/* ---------------- REDUCER ---------------- */

function cartReducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItem = state.items.find(
        item => item.id === action.payload.id
      );

      if (existingItem) {
        return {
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }

      return {
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };
    }

    case "REMOVE_ITEM":
      return {
        items: state.items.filter(item => item.id !== action.payload)
      };

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
}

/* ---------------- COMPONENT ---------------- */

function Cart() {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const totalPrice = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <button
        onClick={() =>
          dispatch({
            type: "ADD_ITEM",
            payload: { id: 1, name: "Laptop", price: 50000, quantity: 1 }
          })
        }
      >
        Add Laptop
      </button>

      <button
        onClick={() =>
          dispatch({
            type: "ADD_ITEM",
            payload: { id: 2, name: "Phone", price: 20000, quantity: 1 }
          })
        }
      >
        Add Phone
      </button>

      <ul>
        {state.items.map(item => (
          <li key={item.id}>
            {item.name} - ₹{item.price} × {item.quantity}
            <button
              onClick={() =>
                dispatch({ type: "REMOVE_ITEM", payload: item.id })
              }
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <h3>Total: ₹{totalPrice}</h3>

      <button onClick={() => dispatch({ type: "CLEAR_CART" })}>
        Clear Cart
      </button>
    </div>
  );
}

export default Cart;
