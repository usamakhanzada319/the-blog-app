import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Protected({ children, authentication = true }) {
  const authStatus = useSelector((state) => state.auth.status);
  const [loader, setLoader] = useState(true);
  const navigate = useNavigate();
  const LoadingComponent = () => (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-xl">Loading...</div>
    </div>
  );
  useEffect(() => {
    if (authentication && authStatus !== authentication) {
      //authentication=true,&& authStatus=true !== authentication=true => false && (false !== true)=true{false && true} => navigate("/login")

      navigate("/login");
    } else if (!authentication && authStatus !== authentication) {
      //!authentication=(!true)= false,&& authStatus=true !== authentication=true => false && (true !== true)=false{false && false} => navigate("/")
      navigate("/");
    }
    setLoader(false);
  }, [navigate, authStatus, authentication]);
  return loader ? <LoadingComponent /> : children;
}

export default Protected;
