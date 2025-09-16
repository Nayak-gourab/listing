import { Routes, Route } from 'react-router-dom';
import AllProductsPage from './pages/AllProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import SearchPage from './pages/SearchPage';
import SignUp from './pages/SignUpPage.jsx';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoginPage from './pages/LoginPage.jsx';
import AddOrUpdateListing from './pages/AddOrUpdateListing.jsx';

import MyProducts from './pages/MyProducts.jsx';


function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow bg-black">
        <Routes>
          <Route path="/" element={<AllProductsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/SignUp" element={<SignUp />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/myproducts" element={<MyProducts />} />
          <Route path="/add" element={<AddOrUpdateListing />} />
          <Route path="/add/:id" element={<AddOrUpdateListing />} />


        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;