import React from "react";
import { useWishlist } from "../context/WishlistContext";
import { productsData } from "../data/products";
import "./Wishlist.css";
import { useQuickView } from "../context/QuickViewContext";
import { useCompare } from "../context/CompareContext";

const Wishlist = () => {
    const { wishlist, toggleWishlist } = useWishlist();
    const { openQuickView } = useQuickView();
    const { addToCompare } = useCompare();

  
    const wishlistedProducts = productsData.filter((product) =>
        wishlist.includes(product.id)
    );

    return (
        <section className="Wishlist-theme">
            <div className="Wishlist-page-header">
                <div className="heading-img">
                    <img src="/imgs/page-title-blog.png" alt="page-title-blog" />
                    <h2 className="Wishlist-title text-center">Your wishlist</h2>
                </div>
            </div>

            <div className="wishlist-container">
                {wishlistedProducts.length === 0 ? (
                    <div className="wishlist-empty-state">
                        <div className="empty-icon">
                            <i className="fa-regular fa-heart"></i>
                        </div>
                        <h3 className="empty-title">Your wishlist is empty</h3>
                        <p className="empty-desc">
                            You haven't added any items to your wishlist yet. Browse our shop to find your favorites!
                        </p>
                        <a href="/" className="continue-shopping-btn">
                            Continue Shopping
                        </a>
                    </div>
                ) : (
                    <div className="wishlist-products-grid">
                        {wishlistedProducts.map((product) => {
                            return (
                                <div className="product-card" key={product.id}>
                                    <div className="product-imgs">
                                        <img src={product.img} alt={product.name} />
                                        {product.extraImgs && product.extraImgs.length > 0 && (
                                            <div className="extra-imgs">
                                                {product.extraImgs.map((eimg, idx) => (
                                                    <img key={idx} src={eimg} alt={`extra-${idx}`} />
                                                ))}
                                            </div>
                                        )}

                                        {product.discount && (
                                            <span className="product-badge-discount">{product.discount}</span>
                                        )}

                                        {product.countdown && (
                                            <div className="product-timer-pill">
                                                {product.countdown}
                                            </div>
                                        )}

                                        <div className="product-icons">
                                            <i className="fa-solid fa-bag-shopping"><span className="notes">Quick add</span></i>
                                            <i
                                                className="fa-solid fa-heart wishlisted-active"
                                                onClick={() => toggleWishlist(product.id)}
                                                style={{ cursor: 'pointer', color: '#ea3d3d' }}
                                            >
                                                <span className="notes">Remove from Wishlist</span>
                                            </i>
                                            <i 
                                                className="fa-solid fa-code-compare" 
                                                onClick={() => addToCompare(product.id)}
                                                style={{ cursor: 'pointer' }}
                                            >
                                                <span className="notes">Add to Compare</span>
                                            </i>
                                            <i 
                                                className="fa-regular fa-eye" 
                                                onClick={() => openQuickView(product.id)}
                                                style={{ cursor: 'pointer' }}
                                            >
                                                <span className="notes">Quick view</span>
                                            </i>
                                        </div>
                                        {product.sizes && product.sizes.length > 0 && (
                                            <div className="product-size">
                                                <p>
                                                    {product.sizes.map((size, idx) => (
                                                        <span key={idx} className="size">{size}</span>
                                                    ))}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                    <div className="product-name">{product.name}</div>
                                    <div className="product-price">{product.price}</div>
                                    {product.colors && product.colors.length > 0 && (
                                        <div className="product-color">
                                            {product.colors.map((col, idx) => (
                                                <i key={idx} className="fa-solid fa-circle" style={{ color: col }}></i>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>


    );
};

export default Wishlist;