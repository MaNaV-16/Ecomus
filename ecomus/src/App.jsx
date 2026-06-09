import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Wishlist from "./pages/Wishlist"
import Cart from "./pages/Cart"
import ProductDetail from "./pages/Product-detail"
import { WishlistProvider } from "./context/WishlistContext"
import { QuickViewProvider } from "./context/QuickViewContext"
import { CompareProvider } from "./context/CompareContext"
import { CartProvider } from "./context/CartContext"
import QuickView from "./components/QuickView"
import Compare from "./components/Compare"
import "./App.css"


function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <QuickViewProvider>
          <CompareProvider>
            <Router>
              <Navbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/product-detail" element={<ProductDetail />} />
              </Routes>
              <Footer />
              <QuickView />
              <Compare />
            </Router>
          </CompareProvider>
        </QuickViewProvider>
      </WishlistProvider>
    </CartProvider>
  )
}

export default App