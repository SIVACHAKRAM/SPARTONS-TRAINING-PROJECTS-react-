import { products, type Product } from '../data/products';
import { addToCart , incrementQuantity , decrementQunatity } from '../redux/cartSlice';
import './Products.css';
import { useDispatch, useSelector } from 'react-redux';


const Products = () => {
  const cart = useSelector ((state:any)=> state.cart);
  const isAddedToCart = (product:Product)=>cart?.items?.some((item:any)=>item.id === product.id);
  const getProductsQuantity = (productId: number)=>{
    const item = cart?.items?.find((item:any)=>item.id === productId);
  }
  const dispatch = useDispatch ();
  const handleAddToCart = (product : Product)=>{
    dispatch(addToCart(product));
  }
  return (
    <div className="products-container">
      <h2 className="products-title">Our Products</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img 
              src={product.image} 
              alt={product.name} 
              className="product-image"
            />
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <p className="product-price">${product.price.toFixed(2)}</p>
              
              <div className="product-actions">
               {isAddedToCart(product) ? (
                <div className="quantity-controls">
                  <button className="quantity-btn">-</button>
                    <span className="quantity-display">1</span>
                    <button className="quantity-btn">+</button>
                  </div>
                ) : (
                  <button className="add-to-cart-btn" onClick={() => handleAddToCart(product)}>
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;

