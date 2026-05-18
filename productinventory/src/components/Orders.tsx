interface ProductsInfo {
  id: number;
  name: string;
  price: number;
  quantity: number;
  description: string;
}

interface OrdersProps {
  orders: ProductsInfo[];
}

function Orders({ orders }: OrdersProps) {
  return (
    <div>
      <h1>Your Orders</h1>

      {orders.length === 0 && <p>No orders placed yet.</p>}

      {orders.map((item) => (
        <div key={item.id} className="list-container">
          <p>Name: {item.name}</p>
          <p>Description: {item.description}</p>
          <p>Price: {item.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Orders;
