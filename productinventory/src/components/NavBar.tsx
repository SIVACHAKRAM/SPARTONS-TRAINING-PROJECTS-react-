type NavProps = {
  setView: (view: "products" | "cart" | "orders" | "Home") => void;
};
function NavBar({setView}:NavProps) {
  return (
    <div className="NavBarClass">
        <div className="HeadingClass">
            <h1>ProductInventory Management</h1>
        </div>
        <div className="HeadingButtons">
            <button className="navbar-btn" type="button" onClick={()=>setView("Home")}>Home</button>
            <button className="navbar-btn" type="button" onClick={()=>setView("orders")}>Orders</button>
            <button className="navbar-btn" type="button" onClick={()=>setView("cart")}>Cart</button>
        </div>
    </div>
  );
}

export default NavBar;
