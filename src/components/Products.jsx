import { useDispatch } from "react-redux";
import { addToCart } from "../slices/cartSlice";
import { addToFav } from "../slices/favSlice";

const sampleProducts = [
  { id: 1, name: "Casual Shirt", price: 20, img: "https://picsum.photos/200?random=1" },
  { id: 2, name: "Running Shoes", price: 50, img: "https://picsum.photos/200?random=2" },
  { id: 3, name: "Smart Watch", price: 100, img: "https://picsum.photos/200?random=3" },
  { id: 4, name: "Denim Jacket", price: 60, img: "https://picsum.photos/200?random=4" },
  { id: 5, name: "Leather Wallet", price: 30, img: "https://picsum.photos/200?random=5" },
  { id: 6, name: "Bluetooth Earbuds", price: 80, img: "https://picsum.photos/200?random=6" },
  { id: 7, name: "Formal Pants", price: 40, img: "https://picsum.photos/200?random=7" },
  { id: 8, name: "Sunglasses", price: 25, img: "https://picsum.photos/200?random=8" },
  { id: 9, name: "Backpack", price: 55, img: "https://picsum.photos/200?random=9" },
  { id: 10, name: "Sports Cap", price: 15, img: "https://picsum.photos/200?random=10" },
  { id: 11, name: "Hoodie", price: 45, img: "https://picsum.photos/200?random=11" },
  { id: 12, name: "Laptop Bag", price: 70, img: "https://picsum.photos/200?random=12" },
  { id: 13, name: "Fitness Tracker", price: 90, img: "https://picsum.photos/200?random=13" },
  { id: 14, name: "Winter Coat", price: 120, img: "https://picsum.photos/200?random=14" },
  { id: 15, name: "Graphic T-Shirt", price: 18, img: "https://picsum.photos/200?random=15" },
  { id: 16, name: "Casual Sneakers", price: 65, img: "https://picsum.photos/200?random=16" },
  { id: 17, name: "Travel Mug", price: 12, img: "https://picsum.photos/200?random=17" },
  { id: 18, name: "Baseball Jacket", price: 85, img: "https://picsum.photos/200?random=18" },
  { id: 19, name: "Wireless Mouse", price: 22, img: "https://picsum.photos/200?random=19" },
  { id: 20, name: "Headphones", price: 95, img: "https://picsum.photos/200?random=20" },
];

export default function Products() {
  const dispatch = useDispatch();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {sampleProducts.map((p) => (
        <div key={p.id} className="border p-4 rounded shadow bg-white">
          <img
            src={p.img}
            alt={p.name}
            className="w-full h-40 object-cover rounded mb-2"
          />
          <h2 className="font-bold text-lg">{p.name}</h2>
          <p className="text-gray-600 mb-2">${p.price}</p>
          <div className="flex gap-2 mt-2">
            <button
              className="flex-1 px-2 py-1 bg-blue-500 text-white rounded"
              onClick={() => dispatch(addToCart(p))}
            >
              Add to Cart
            </button>
            <button
              className="flex-1 px-2 py-1 bg-pink-500 text-white rounded"
              onClick={() => dispatch(addToFav(p))}
            >
              ♥ Fav
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
