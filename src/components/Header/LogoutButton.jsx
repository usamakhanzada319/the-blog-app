import React from "react";
import { useDispatch } from "react-redux";
import { logout } from "../../store/authSlice";
import authService from "../../appwrite/appwrite";

function LogoutButton() {
  const dispatch = useDispatch();
  function HandelLogout() {
    authService
      .logout()
      .then(() => dispatch(logout())) //services always promises return karti hn .then() laga kr usy handel karna hota ha
      .catch((error) => console.log(error));
  }
  return (
    <button
      className="inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
      onClick={HandelLogout}
    >
      Logout
    </button>
  );
}

export default LogoutButton;
