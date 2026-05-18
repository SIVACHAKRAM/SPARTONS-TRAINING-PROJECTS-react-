
interface ProductsInfo {
    id: number;
    name: string;
    price: number;
    quantity: number;
    description: string;
}
interface CartProps {
    cart: ProductsInfo[];
    removeFromCart:(id:number)=>void;
    confirmOrder:(item:ProductsInfo)=>void;
    checkout:() =>void;
}

function Cart({ cart, removeFromCart,confirmOrder , checkout}: CartProps) {
    return (
        <div>
            <h1>Your Cart</h1>

            {cart.length === 0 && <p>No items added yet.</p>}

            {cart.map((item) => (
                <div key={item.id} className="list-container">
                    <p>Id:{item.id}</p>
                    <p>Name: {item.name}</p>
                    <p>Description: {item.description}</p>
                    <p>Price: {item.price}</p>
                    <p>Quantity: {item.quantity}</p>

                    <button onClick={() => confirmOrder(item)}>Order</button>
                    <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
            ))}

            {cart.length > 0 && (
            <button className="checkoutBtn" onClick={checkout}>
            Checkout
            </button>
      )}
            
        </div>
    );
}

export default Cart;
