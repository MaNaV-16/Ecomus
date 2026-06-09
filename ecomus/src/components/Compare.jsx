import React from "react";
import { useCompare } from "../context/CompareContext";
import { productsData } from "../data/products";
import "./Compare.css";

const Compare = () => {
  const {
    comparedIds,
    removeFromCompare,
    clearAllCompare,
    isCompareBarVisible,
    closeCompareBar,
  } = useCompare();

  if (!isCompareBarVisible || comparedIds.length === 0) return null;

  
  const selectedProducts = comparedIds.map((id) =>
    productsData.find((p) => p.id === id)
  );


  const slots = [0, 1, 2];

  return (
    <div className="compare-sticky-bar">
      <div className="compare-bar-container">
        
      
        <div className="compare-bar-left">
          <h3 className="compare-bar-title">Compare Products</h3>
        </div>

        
        <div className="compare-bar-middle">
          <div className="compare-slots-flex">
            {slots.map((index) => {
              const product = selectedProducts[index];
              return (
                <div key={index} className="compare-slot-item">
                  {product ? (
                    <div className="compare-product-card animate-pop">
                      <div className="compare-thumb-wrapper">
                        <img src={product.img} alt={product.name} className="compare-thumb-img" />
                        <button
                          className="compare-thumb-remove"
                          onClick={() => removeFromCompare(product.id)}
                          title="Remove product"
                        >
                          <i className="fa-solid fa-xmark"></i>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="compare-slot-placeholder">
                      <div className="slot-dot-ring"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      
        <div className="compare-bar-right">
          <div className="compare-actions-stack">
            <div className="compare-row-main">
              <button className="compare-btn-submit" type="button">
                Compare
              </button>
              <button 
                className="compare-btn-dismiss" 
                onClick={closeCompareBar}
                aria-label="Close Compare Bar"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <button 
              className="compare-btn-clear-link" 
              type="button"
              onClick={clearAllCompare}
            >
              Clear All
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Compare;
