import { useSelector, useDispatch } from "react-redux";
import { logout } from "../slices/authSlice";
import { Link } from "react-router-dom";

export default function Navbar() {
  const cart = useSelector((state) => state.cart);
  const favs = useSelector((state) => state.favourites);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  return (
    <nav className="flex justify-between p-4 bg-blue-600 text-white">
      <Link to="/" className="font-bold">ShopLite</Link>
      <div className="flex gap-4 items-center">
        <Link to="/cart">Cart ({cart.length})</Link>
        <Link to="/favourites">Favs ({favs.length})</Link>
        {user ? (
          <button onClick={() => dispatch(logout())}>
            Logout ({user.username})
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
