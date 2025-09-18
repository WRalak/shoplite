import { useDispatch } from "react-redux";
import { login } from "../slices/authSlice";

export default function Login() {
  const dispatch = useDispatch();

  const handleLogin = () => {
    dispatch(login({ username: "JohnDoe" }));
  };

  return (
    <div className="p-4">
      <button
        className="px-4 py-2 bg-green-600 text-white rounded"
        onClick={handleLogin}
      >
        Login
      </button>
    </div>
  );
}
