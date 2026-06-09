import React, { createContext, useState, useContext, useEffect } from "react";

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
  const [comparedIds, setComparedIds] = useState([]);
  const [isCompareBarVisible, setIsCompareBarVisible] = useState(false);

  const addToCompare = (productId) => {
    if (comparedIds.includes(productId)) return;
    
    if (comparedIds.length >= 3) {
      alert("You can compare up to 3 products only.");
      return;
    }

    setComparedIds((prev) => [...prev, productId]);
    setIsCompareBarVisible(true);
  };

  const removeFromCompare = (productId) => {
    setComparedIds((prev) => prev.filter((id) => id !== productId));
  };

  const clearAllCompare = () => {
    setComparedIds([]);
    setIsCompareBarVisible(false);
  };

  const closeCompareBar = () => {
    setIsCompareBarVisible(false);
  };

  const openCompareBar = () => {
    if (comparedIds.length > 0) {
      setIsCompareBarVisible(true);
    }
  };

  useEffect(() => {
    if (comparedIds.length === 0) {
      setIsCompareBarVisible(false);
    }
  }, [comparedIds]);

  return (
    <CompareContext.Provider
      value={{
        comparedIds,
        addToCompare,
        removeFromCompare,
        clearAllCompare,
        isCompareBarVisible,
        closeCompareBar,
        openCompareBar,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => useContext(CompareContext);
