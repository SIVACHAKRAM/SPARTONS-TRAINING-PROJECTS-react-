import './PageStyles.css';

const Products = () => {
  const products = [
    { id: 1, name: 'Laptop Pro', category: 'Electronics', price: '$1,299', stock: 45 },
    { id: 2, name: 'Wireless Mouse', category: 'Accessories', price: '$29', stock: 120 },
    { id: 3, name: 'USB-C Hub', category: 'Accessories', price: '$49', stock: 78 },
    { id: 4, name: 'Monitor 4K', category: 'Electronics', price: '$599', stock: 23 },
  ];

  return (
    <div className="page-container">
      <h2>Products</h2>
      <div className="content-section">
        <div className="table-header">
          <h3>Product Inventory</h3>
          <button className="primary-btn">Add Product</button>
        </div>
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">📦</div>
              <h4>{product.name}</h4>
              <p className="product-category">{product.category}</p>
              <div className="product-footer">
                <span className="product-price">{product.price}</span>
                <span className="product-stock">Stock: {product.stock}</span>
              </div>
              <button className="primary-btn full-width">View Details</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;

