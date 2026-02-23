import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavComp from "./components/NavComp";
import Wishlist from "./pages/Wishlist";
import ProductDetails from "./pages/ProductDetails";
import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";
import CheckoutDetails from "./pages/Checkout";

export default function App() {
    return (
        <BrowserRouter>
            <NavComp />
            <Routes>
                <Route path="/" element={<Home />} />



                <Route path="/products" element={<ProductList />} />

                <Route path="/category/:category" element={<ProductList />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/cart" element={<Cart />} />

                <Route path="/signup" element={<Signup />} />
                <Route path="/login" element={<Login />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<NotFound />} />
                <Route path="/checkout-details" element={<CheckoutDetails/>}/>

            </Routes>
            <Footer />
        </BrowserRouter>
    );
}
