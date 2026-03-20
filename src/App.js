import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Cart from './components/Cart';
import Footer from './components/Footer';
import { useState } from 'react';

function App() {
  const [showCart, setShowCart] = useState(false);

  return (
    <BrowserRouter>
      <div className="bg-gray-100 min-h-screen">
        <Header setShowCart={setShowCart} showCart={showCart} />
        {showCart ? (
          <Cart setShowCart={setShowCart} />
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        )}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;