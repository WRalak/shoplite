import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart, clearCart } from "../slices/cartSlice";

export default function CartPage() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  if (cart.length === 0) {
    return <div className="p-4">Your cart is empty.</div>;
  }

  // calculate total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Cart</h2>
      <div className="grid gap-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="border p-4 rounded flex justify-between items-center"
          >
            <div>
              <p className="font-bold">{item.name}</p>
              <p>${item.price} x {item.quantity} = ${item.price * item.quantity}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="px-2 py-1 bg-red-500 text-white rounded"
              >
                -
              </button>
              <span className="px-2">{item.quantity}</span>
              <button
                onClick={() => dispatch(addToCart(item))}
                className="px-2 py-1 bg-green-500 text-white rounded"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-between items-center font-bold text-lg">
        <span>Total: ${total}</span>
        <button
          onClick={() => dispatch(clearCart())}
          className="px-4 py-2 bg-gray-700 text-white rounded"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
}
