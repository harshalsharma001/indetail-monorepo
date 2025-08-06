"use client";
import React, { createContext, useState } from "react";

export const UserContext = createContext();
export const ContextProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);

  const updateSetLoading = (newState) => setIsLoading(newState);

  return (
    <UserContext.Provider
      value={{
        isLoading,
        setIsLoading,
        updateSetLoading,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
