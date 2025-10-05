import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import './App.css';
import Home from './Home';
import Shop from './Shop';
import MyAccount from './MyAccount';
import About from './About';
import ContactUs from './ContactUs';
import Cart from './Cart';

const products = [
  { id: 1, name: 'Laptop', price: 45999, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop' },
  { id: 2, name: 'Phone', price: 25999, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=200&fit=crop' },
  { id: 3, name: 'Headphones', price: 8999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop' },
  { id: 4, name: 'Watch', price: 12999, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop' },
  { id: 5, name: 'Tablet', price: 18999, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200&h=200&fit=crop' },
  { id: 6, name: 'Camera', price: 35999, image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=200&h=200&fit=crop' },
  { id: 7, name: 'Speaker', price: 5999, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&h=200&fit=crop' },
  { id: 8, name: 'Keyboard', price: 3999, image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=200&h=200&fit=crop' },
  { id: 9, name: 'Mouse', price: 1999, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&h=200&fit=crop' },
  { id: 10, name: 'Monitor', price: 15999, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=200&h=200&fit=crop' }
];

function AppContent() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? {...item, quantity: item.quantity + 1} : item
      ));
    } else {
      setCart([...cart, {...product, quantity: 1}]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>NARESH TRADERS</h1>
        <nav>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/shop" className={location.pathname === '/shop' ? 'active' : ''}>Shop</Link>
          <Link to="/myaccount" className={location.pathname === '/myaccount' ? 'active' : ''}>My Account</Link>
          <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About</Link>
          <Link to="/contactus" className={location.pathname === '/contactus' ? 'active' : ''}>Contact Us</Link>
        </nav>
        <button onClick={() => setShowCart(!showCart)} className="cart-btn">
          Cart ({cart.length})
        </button>
      </header>

      {showCart ? (
        <Cart cart={cart} removeFromCart={removeFromCart} total={total} />
      ) : (
        <div className="content">
          <Routes>
            <Route path="/" element={
              <Home 
                products={products}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                addToCart={addToCart}
                filteredProducts={filteredProducts}
              />
            } />
            <Route path="/shop" element={<Shop filteredProducts={filteredProducts} addToCart={addToCart} />} />
            <Route path="/myaccount" element={<MyAccount />} />
            <Route path="/about" element={<About />} />
            <Route path="/contactus" element={<ContactUs />} />
          </Routes>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;