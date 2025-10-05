import React from 'react';

const Cart = ({ cart, removeFromCart, total }) => {
  return (
    <div className="cart">
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <span>{item.name} x{item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}
          <div className="total">Total: ₹{total}</div>
          <button className="checkout">Checkout</button>
        </>
      )}
    </div>
  );
};

export default Cart;