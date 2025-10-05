import React from 'react';

const Shop = ({ filteredProducts, addToCart }) => {
  return (
    <div className="products">
      {filteredProducts.map(product => (
        <div key={product.id} className="product">
          <img src={product.image} alt={product.name} />
          <h3>{product.name}</h3>
          <p>₹{product.price}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default Shop;