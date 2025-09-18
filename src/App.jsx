import { Provider } from "react-redux";
import { store } from "./store";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Products from "./components/Products";
import CartPage from "./components/CartPage";
import FavouritesPage from "./components/FavouritesPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <Navbar />
          <Routes>
            <Route path="/" element={<Products />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/favourites" element={<FavouritesPage />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;

