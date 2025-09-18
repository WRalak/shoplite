import { useSelector, useDispatch } from "react-redux";
import { removeFromFav } from "../slices/favSlice";
import { addToCart } from "../slices/cartSlice";

export default function FavouritesPage() {
  const favs = useSelector((state) => state.favourites);
  const dispatch = useDispatch();

  if (favs.length === 0) {
    return <div className="p-4">No favourites yet.</div>;
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Favourites</h2>
      <div className="grid gap-4">
        {favs.map((item) => (
          <div key={item.id} className="border p-4 rounded flex justify-between items-center">
            <span>{item.name} - ${item.price}</span>
            <div className="flex gap-2">
              <button
                onClick={() => dispatch(addToCart(item))}
                className="px-2 py-1 bg-blue-500 text-white rounded"
              >
                Add to Cart
              </button>
              <button
                onClick={() => dispatch(removeFromFav(item.id))}
                className="px-2 py-1 bg-red-500 text-white rounded"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
