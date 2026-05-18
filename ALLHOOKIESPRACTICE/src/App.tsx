import { useCallback, useEffect, useContext, useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { CartContext, CartProvider } from "./context/cartContext";
import Products from "./components/ProductComponent";
import CartComponent from "./components/CartComponent";
import UseMemoExample from "./components/useMemo";
import FocusInput from "./components/useRefDom";
import "./App.css";


function AppContext(){
  const CartCtx = useContext(CartContext);
  const [products , setProducts] = useState<string[]>([]);


useEffect(()=>{
  setTimeout(()=>{
    setProducts(["Laptop" , "Phone", "EarBuds"]);
  },1000);
}, []);


const addToCart = useCallback(
  (name:string)=>{
    CartCtx?.dispatch({
      type:"ADD",
      payload:{id:Date.now(),name}
    });
  }, [CartCtx]
);

return(
  <div>
  {products.map(p=> (
    <Products key ={p} name={p} price={100} onAdd={() => addToCart(p)} />
  ))}
  <CartComponent />
    </div>
);
}


function App(){
  return(
    <ThemeProvider>
      <CartProvider>
        <header>
          <AppContext/>
        </header>
        <UseMemoExample/>
        <FocusInput/>
      </CartProvider>
    </ThemeProvider>
    
  );
}

export default App;