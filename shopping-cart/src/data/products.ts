export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 80,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
    description: "High-quality wireless headphones with noise cancellation",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 200,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
    description: "Feature-rich smartwatch with fitness tracking",
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 50,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop",
    description: "Durable backpack with laptop compartment",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 60,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop",
    description: "Portable speaker with excellent sound quality",
  },
  {
    id: 5,
    name: "USB-C Cable",
    price: 13,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=300&h=300&fit=crop",
    description: "Fast charging USB-C cable",
  },
  {
    id: 6,
    name: "Wireless Mouse",
    price: 30,   
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop",
    description: "Ergonomic wireless mouse with precision tracking",
  },
  {
    id: 7,
    name: "Phone Case",
    price: 20,
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300&h=300&fit=crop",
    description: "Protective phone case with sleek design",
  },
  {
    id: 8,
    name: "Desk Lamp",
    price: 40,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&h=300&fit=crop",
    description: "LED desk lamp with adjustable brightness",
  }
];

