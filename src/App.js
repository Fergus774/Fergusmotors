import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Getproducts from './components/Getproducts';
import Addproducts from './components/Addproducts';
import Mpesapayment from './components/Mpesapayment';
import Aboutus from './components/Aboutus';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Ai from './components/Ai';
import Cart from './components/Cart';
import { CartProvider } from './contexts/CartContext';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main className="app-main">
            <div className="page-content container">
              <Routes>
                <Route path="/" element={<Getproducts />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/signin" element={<Signin />} />
                <Route path="/addproducts" element={<Addproducts />} />
                <Route path="/makepayment" element={<Mpesapayment />} />
                <Route path="/aboutus" element={<Aboutus />} />
                <Route path="/cart" element={<Cart />} />
              </Routes>
            </div>
          </main>
          <Ai />
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
