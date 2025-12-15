import React, { useState, useMemo } from "react";

const items = [
  { id: 1, name: "Shoes", price: 1500 },
  { id: 2, name: "Bag", price: 1000 },
  { id: 3, name: "Watch", price: 2000 }
];

const Cart = () => {

  const [cart, setCart] = useState(
    items.map(item => ({ ...item, qty: 1 }))  // Default qty
  );

  const increase = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    ));
  };

  const decrease = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    ));
  };

  const remove = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // 🧠 useMemo for optimization
  const totalItems = useMemo(() => {
    return cart.reduce((total, item) => total + item.qty, 0);
  }, [cart]);

  const totalPrice = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  }, [cart]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Shopping Cart</h2>

      {cart.map((item) => (
        <div key={item.id}>
          {item.name} - Rs {item.price} × {item.qty}
          <button onClick={() => increase(item.id)}>+</button>
          <button onClick={() => decrease(item.id)}>-</button>
          <button onClick={() => remove(item.id)}>Remove</button>
        </div>
      ))}

      <hr />

      <h3>Total Items: {totalItems}</h3>
      <h3>Total Price: Rs {totalPrice}</h3>
    </div>
  );
};

export default Cart;
