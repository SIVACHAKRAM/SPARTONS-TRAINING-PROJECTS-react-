import { useEffect , useState } from "react";
import Cart from "./Cart";
import NavBar from "./NavBar";
import Orders from "./Orders";

interface ProductsInfo{
    id:number;
    name:string;
    price:number;
    quantity:number;
    description:string;
}


function Home() {
    const [list ,setList] = useState<ProductsInfo[]>([]);
    const [cart, setCart] = useState<ProductsInfo[]>(() => JSON.parse(localStorage.getItem("cart") || "[]"));
    const [orders, setOrders] = useState<ProductsInfo[]>(() => JSON.parse(localStorage.getItem("orders") || "[]"));

    const [view , setView] = useState< "Home" | "products" | "cart"  | "orders">("products");

    useEffect(()=>{
        async function productsDataFetch() {
            const res = await fetch("Product.json");
            const data = await res.json();

            setList(data);
        }
          productsDataFetch();
         },[]);


            useEffect(() => {
            localStorage.setItem("cart", JSON.stringify(cart));
        }, [cart]);

        useEffect(() => {
            localStorage.setItem("orders", JSON.stringify(orders));
        }, [orders]);

       function addToCart(item:ProductsInfo){
        setCart([...cart,item]);
        alert(`${item.name} added to cart!`);
        }

        function removeFromCart(id: number) {
        setCart(cart.filter((item) => item.id !== id));
        }


        function confirmOrder(item: ProductsInfo) {
            setOrders([...orders, item]);     
            removeFromCart(item.id); 
            alert(`${item.name} Order Placed`);      
        }
        function checkout() {
            if (cart.length === 0) {
            alert("Cart is empty!");
            return;
            }

            setOrders([...orders, ...cart]);
            setCart([]);
            alert("Order placed successfully!");
        }
          return(
            <>
        <NavBar setView={setView} />

        {view === "Home" && (
            <div className="home-container">
            <h3>Select Products, Cart, or Orders from Navbar</h3>
            </div>
        )}

      {view === "products" && (
        <>
          <h1>Welcome User</h1>
          <h1>Products Available</h1>
          <div className="productsClass">
            
            {list.map((p) => (
              <div key={p.id} className="list-container">
                <p>Name: {p.name}</p>
                <p>Description: {p.description}</p>
                <p>Price: {p.price}</p>
                <p>Quantity: {p.quantity}</p>
                <p>ID: {p.id}</p>
                <button onClick={() => addToCart(p)}>Add To Cart</button>
              </div>
            ))}
          </div>
        </>
        )}

        {view === "cart" && (
            <Cart 
            cart={cart} 
            removeFromCart={removeFromCart}
            confirmOrder={confirmOrder}
            checkout={checkout}
            />
        )}

        {view === "orders" && <Orders orders={orders} />}
        </>
  );
}

export default Home;
