import React, { createContext, useState, useContext } from "react";

const QuickViewContext = createContext();

export const QuickViewProvider = ({ children }) => {
  const [quickViewProductId, setQuickViewProductId] = useState(null);

  const openQuickView = (productId) => {
    setQuickViewProductId(productId);
  };

  const closeQuickView = () => {
    setQuickViewProductId(null);
  };

  return (
    <QuickViewContext.Provider value={{ quickViewProductId, openQuickView, closeQuickView }}>
      {children}
    </QuickViewContext.Provider>
  );
};

export const useQuickView = () => useContext(QuickViewContext);
