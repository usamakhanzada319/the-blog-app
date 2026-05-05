import { useState, useEffect } from "react";
import authService from "./appwrite/appwrite.js";
import { useDispatch } from "react-redux";
import { Header, Footer } from "./components/index.js";
import { Outlet } from "react-router-dom";
import { login, logout } from "./store/authSlice.js";

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService
      .getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login(userData));
        } else {
          dispatch(logout());
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  }, []);

  return !loading ? (
    <div className="min-h-screen flex flex-wrap content-between bg-gray-400">
      <div className="w-full block">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  ) : (
    <div className="min-h-screen flex items-center justify-center bg-gray-400">
      <p className="text-white text-xl">Loading...</p>
    </div>
  );
}

export default App;
