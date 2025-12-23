
import './App.css';
import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './Home';
import ProductDetails from './ProductDetails';
import Seller from './Seller';
import About from './About';
import Contact from './Contact';

export default function App(){
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState(()=>{
    try{ return JSON.parse(localStorage.getItem('cart')||'[]'); }catch{ return []; }
  });

  useEffect(()=>{ localStorage.setItem('cart', JSON.stringify(cart)); },[cart]);

  function addToCart(item){
    setCart(prev=>{
      const next = prev.slice();
      const idx = next.findIndex(x=>x.id === item.id);
      if(idx >= 0){ next[idx] = {...next[idx], qty: next[idx].qty + 1}; }
      else { next.push({...item, qty: 1}); }
      return next;
    });
  }

  const cartCount = cart.reduce((s,i)=>s + (i.qty || 0), 0);

  return (
    <div className="App">
      <Header searchValue={searchTerm} onSearchChange={setSearchTerm} cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home searchTerm={searchTerm} addToCart={addToCart} />} />
        <Route path="/products/:id" element={<ProductDetails onAddToCart={addToCart} />} />
        <Route path="/seller" element={<Seller />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  );
}
