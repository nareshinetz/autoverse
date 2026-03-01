import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Pages/Login';
import Cart from './Pages/Cart';
import Checkout from './Pages/Checkout';
import Success from './Pages/Success';
import Navbar from './Pages/Navbar';
import Home from './Pages/Home'
import Footer from './Pages/Footer';
import Products from './Pages/Products';
import ProductDetails from './Pages/ProductDetails';
import VehicleHelp from './Pages/VehicleHelp';
import Register from './Pages/Register';
import Profile from './Pages/Profile';
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<Success />} />
          <Route path="/products" element={<Products />} />
          <Route path="/vehiclehelp" element={<VehicleHelp />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/register" element={<Register/>} />
        </Routes>
        <Footer/>
      </div>
    </Router>
  );
}

export default App;
