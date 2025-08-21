"use client";
import React, { useContext } from "react";
import { UserContext } from "../Context/UserContext";

const Loader = () => {
  const { isLoading } = useContext(UserContext);

  return isLoading ? (
    <div className="fixed inset-0 flex items-center justify-center bg-[#00000090] z-[999999999]">
      <div className="flex justify-between items-center space-x-3">
        <span className="h-4 w-4 bg-[#1D627F] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
        <span className="h-4 w-4 bg-[#1D627F] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
        <span className="h-4 w-4 bg-[#1D627F] rounded-full animate-bounce"></span>
      </div>
    </div>
  ) : (
    ""
  );
};

export default Loader;
