import React, { useState, useEffect } from "react";
import { useQuickView } from "../context/QuickViewContext";
import { productsData } from "../data/products";
import { useWishlist } from "../context/WishlistContext";
import "./QuickView.css";
import { useCompare } from "../context/CompareContext";
import { useCart } from "../context/CartContext";

const QuickView = () => {
  const { quickViewProductId, closeQuickView } = useQuickView();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare } = useCompare();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const product = productsData.find((p) => p.id === quickViewProductId);

  useEffect(() => {
    if (product) {
      setQuantity(1);
      setSelectedColor(product.colors ? product.colors[0] : "");
      setSelectedSize(product.sizes ? product.sizes[0] : "");
      setCurrentImgIndex(0);
      
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [product]);

  if (!product) return null;

  const allImgs = [product.img, ...(product.extraImgs || [])];

  const handleNextImg = () => {
    setCurrentImgIndex((prev) => (prev + 1) % allImgs.length);
  };

  const handlePrevImg = () => {
    setCurrentImgIndex((prev) => (prev - 1 + allImgs.length) % allImgs.length);
  };

  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="qv-modal-backdrop" onClick={closeQuickView}>
      <div className="qv-modal-wrapper" onClick={(e) => e.stopPropagation()}>
       
        <button className="qv-modal-close-trigger" onClick={closeQuickView} aria-label="Close">
          <i className="fa-solid fa-xmark"></i>
        </button>

        <div className="qv-modal-grid">
         
          <div className="qv-media-pane">
            <div className="qv-pane-slider">
              <img src={allImgs[currentImgIndex]} alt={product.name} className="qv-pane-image" />
              
              {allImgs.length > 1 && (
                <>
                  <button className="qv-nav-arrow qv-arrow-prev" onClick={handlePrevImg} aria-label="Previous image">
                    <i className="fa-solid fa-angle-left"></i>
                  </button>
                  <button className="qv-nav-arrow qv-arrow-next" onClick={handleNextImg} aria-label="Next image">
                    <i className="fa-solid fa-angle-right"></i>
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="qv-specs-pane">
            <h2 className="qv-prod-title">{product.name}</h2>

            <div className="qv-badge-strip">
              <span className="qv-best-seller-pill">BEST SELLER</span>
              <span className="qv-active-cart-notice">
                <i className="fa-solid fa-bolt"></i> Selling fast! 48 people have this in their carts.
              </span>
            </div>

            <div className="qv-prod-price">{product.price}</div>

            <p className="qv-prod-blurb">
              Nunc arcu faucibus a et lorem eu a mauris adipiscing conubia ac aptent ligula facilisis a auctor habitant parturient a a. Interdum fermentum.
            </p>
            {product.colors && product.colors.length > 0 && (
              <div className="qv-spec-attribute">
                <div className="qv-spec-label">Color: <span className="qv-spec-selection">{selectedColor}</span></div>
                <div className="qv-swatches-flex">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      className={`qv-swatch-bubble ${selectedColor === color ? "is-selected" : ""}`}
                      style={{ 
                        backgroundColor: color === "white" ? "#ffffff" : color,
                        border: color === "white" ? "1px solid #e5e5e5" : "none" 
                      }}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div className="qv-spec-attribute">
                <div className="qv-size-heading-bar">
                  <div className="qv-spec-label">Size: <span className="qv-spec-selection">{selectedSize}</span></div>
                  <button type="button" className="qv-guide-link">Find your size</button>
                </div>
                <div className="qv-sizes-grid">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={`qv-size-box ${selectedSize === size ? "is-active" : ""}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="qv-spec-attribute">
              <div className="qv-spec-label">Quantity</div>
              <div className="qv-quantity-capsule">
                <button className="qv-qty-action" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">−</button>
                <span className="qv-qty-numeric">{quantity}</span>
                <button className="qv-qty-action" onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity">+</button>
              </div>
            </div>

            <div className="qv-actions-row">
              <button 
                className="qv-btn-add-cart"
                onClick={() => {
                  addToCart(product.id, selectedColor || null, selectedSize || null);
                  closeQuickView();
                }}
              >
                Add to cart — {product.price}
              </button>
              
              <button 
                className={`qv-btn-utility ${isWishlisted ? "is-loved" : ""}`} 
                onClick={() => toggleWishlist(product.id)}
                title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <i className={`${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart`}></i>
              </button>
              
              <button 
                className="qv-btn-utility" 
                title="Add to Compare"
                onClick={() => addToCompare(product.id)}
              >
                <i className="fa-solid fa-code-compare"></i>
              </button>
            </div>

            <div className="qv-paypal-section">
              <button className="qv-btn-paypal">
                Buy with PayPal
              </button>
              <button type="button" className="qv-alt-pays-link">More payment options</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickView;
