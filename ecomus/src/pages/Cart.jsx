import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { productsData } from "../data/products";
import "./Cart.css";
import { useQuickView } from "../context/QuickViewContext";
import { useCompare } from "../context/CompareContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const Cart = () => {
    const { cart, addToCart, removeFromCart, updateQuantity } = useCart();
    const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
    const { openQuickView } = useQuickView();
    const { addToCompare } = useCompare();

    const parsePrice = (priceStr) => {
        return parseFloat(priceStr.replace(/[^0-9.]/g, "")) || 0;
    };

    const cartItems = cart.map((item) => {
        const product = productsData.find((p) => p.id === item.productId);
        if (!product) return null;
        const unitPrice = parsePrice(product.price);
        return {
            ...item,
            product,
            unitPrice,
            totalPrice: unitPrice * item.quantity,
        };
    }).filter(Boolean);

    const subtotal = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
    const FREE_SHIPPING_THRESHOLD = 75;
    const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

    const [timeLeft, setTimeLeft] = useState(10 * 60);
    useEffect(() => {
        if (cartItems.length === 0) return;
        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, [cartItems.length]);

    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const seconds = String(timeLeft % 60).padStart(2, "0");

    const [giftWrap, setGiftWrap] = useState(false);
    const giftWrapCost = giftWrap ? 5.0 : 0;
    const finalSubtotal = subtotal + giftWrapCost;

    const [agreeTerms, setAgreeTerms] = useState(false);

    const [showEstimate, setShowEstimate] = useState(false);

    return (
        <div className="cart-container">
            <div className="cart-content">
                <div className="cart-header">
                    <div className="cart-img">
                        <img src="/imgs/page-title-blog.png" alt="page-title-blog" />
                        <h2 className="title">Shopping Cart</h2>
                    </div>
                </div>

                {cartItems.length > 0 && (
                    <div className="Cart-text">
                        <div className="Cart-icon-1"><i className="fa-solid fa-fire"></i></div>
                        <p>These products are limited, checkout within</p>
                        <div className="Timer">{minutes}m:{seconds}s</div>
                    </div>
                )}

                <div className="Main-cart">
                    <div className="cart-prod-container">
                        <div className="cart-prod-header">
                            <h3>Product</h3>
                            <h3>Price</h3>
                            <h3>Quantity</h3>
                            <h3>Total</h3>
                        </div>

                        {cartItems.length === 0 ? (
                            <div className="cart-empty-state">
                                <div className="cart-empty-icon">
                                    <i className="fa-solid fa-bag-shopping"></i>
                                </div>
                                <h3 className="cart-empty-title">Your cart is empty</h3>
                                <p className="cart-empty-desc">
                                    Add items to your cart to see them here.
                                </p>
                                <a href="/" className="cart-continue-btn">Continue Shopping</a>
                            </div>
                        ) : (
                            <div className="cart-items-list">
                                {cartItems.map((item, idx) => (
                                    <div className="cart-item-row" key={`${item.productId}-${item.selectedColor}-${item.selectedSize}-${idx}`}>
                                        <div className="cart-item-product">
                                            <div className="cart-item-img">
                                                <img src={item.product.img} alt={item.product.name} />
                                            </div>
                                            <div className="cart-item-info">
                                                <div className="cart-item-name">{item.product.name}</div>
                                                <div className="cart-item-variant">
                                                    {item.selectedColor && <span>{item.selectedColor}</span>}
                                                    {item.selectedColor && item.selectedSize && " / "}
                                                    {item.selectedSize && <span>{item.selectedSize}</span>}
                                                </div>
                                                <button
                                                    className="cart-item-remove"
                                                    onClick={() => removeFromCart(item.productId, item.selectedColor, item.selectedSize)}
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                        <div className="cart-item-price">${item.unitPrice.toFixed(2)}</div>
                                        <div className="cart-item-quantity">
                                            <div className="cart-qty-capsule">
                                                <button
                                                    className="cart-qty-btn"
                                                    onClick={() => updateQuantity(item.productId, item.selectedColor, item.selectedSize, item.quantity - 1)}
                                                >−</button>
                                                <span className="cart-qty-num">{item.quantity}</span>
                                                <button
                                                    className="cart-qty-btn"
                                                    onClick={() => updateQuantity(item.productId, item.selectedColor, item.selectedSize, item.quantity + 1)}
                                                >+</button>
                                            </div>
                                        </div>
                                        <div className="cart-item-total">${item.totalPrice.toFixed(2)}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="Note">
                        <label htmlFor="note">Add Order Note</label>
                        <textarea id="note" placeholder="How can we help you?" rows="4"></textarea>
                    </div>

                    <div className="Shipping">
                        <div className="Shipping-bar">
                            <div className="Progress-bar-track">
                                <div className="Progress-bar-fill" style={{ width: `${shippingProgress}%` }}></div>
                                <div className="Progress-bar-icon" style={{ left: `${Math.min(shippingProgress, 96)}%` }}>
                                    <i className="fa-solid fa-truck-fast"></i>
                                </div>
                            </div>
                            <h3 className="Shipping-title">
                                {amountToFreeShipping > 0 ? (
                                    <>Buy <span className="price-highlight">${amountToFreeShipping.toFixed(2)}</span> more to enjoy <strong>Free Shipping</strong></>
                                ) : (
                                    <>You've earned <strong>Free Shipping!</strong></>
                                )}
                            </h3>
                        </div>
                        <div className="Estimate-shipping">
                            <div className="estimate-header" onClick={() => setShowEstimate(!showEstimate)}>
                                <h3 className="estimate-title">Estimate Shipping</h3>
                                <div className="plus">{showEstimate ? '−' : '+'}</div>
                            </div>
                            <div className="gift-wrap">
                                <label className="custom-checkbox">
                                    <input
                                        type="checkbox"
                                        checked={giftWrap}
                                        onChange={() => setGiftWrap(!giftWrap)}
                                    />
                                    <span className="checkmark"></span>
                                    Do you want a gift wrap? Only <strong>$5.00</strong>
                                </label>
                            </div>
                            <div className="subtotal">
                                <div className="subtotal-row">
                                    <h3 className="subtotal-title">Subtotal</h3>
                                    <div className="subtotal-price">${finalSubtotal.toFixed(2)} USD</div>
                                </div>
                                <p className="subtotal-text">Taxes and <u>shipping</u> calculated at checkout</p>
                            </div>
                            <div className="terms">
                                <label className="custom-checkbox">
                                    <input
                                        type="checkbox"
                                        checked={agreeTerms}
                                        onChange={() => setAgreeTerms(!agreeTerms)}
                                    />
                                    <span className="checkmark"></span>
                                    I agree with the <u><strong>terms and conditions</strong></u>
                                </label>
                                <button className="proceed-btn" disabled={!agreeTerms}>Check out</button>
                            </div>
                            <div className="payment">
                                <div className="payment-text">
                                    Guarantee Safe Checkout
                                </div>
                                <div className="payment-gateways">
                                    <span className="payment-badge-placeholder"><img src="/imgs/visa.png" alt="VISA" /></span>
                                    <span className="payment-badge-placeholder"><img src="/imgs/img-1.png" alt="PayPal" /></span>
                                    <span className="payment-badge-placeholder"><img src="/imgs/img-2.png" alt="Mastercard" /></span>
                                    <span className="payment-badge-placeholder"><img src="/imgs/img-3.png" alt="AMEX" /></span>
                                    <span className="payment-badge-placeholder"><img src="/imgs/img-4.png" alt="Discover" /></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section className="Happy-swiper">
                <div className="happy-swiper-wrapper">
                    <h2 className="happy-swiper-title text-center">Happy Clients</h2>
                    <p className="happy-swiper-text text-center">Hear what they say about us</p>
                    <div className="happy-swiper-container-relative">
                        <Swiper
                            modules={[Navigation]}
                            navigation={{
                                prevEl: '.happy-prev',
                                nextEl: '.happy-next',
                            }}
                            slidesPerView={3}
                            spaceBetween={30}
                            breakpoints={{
                                320: { slidesPerView: 1 },
                                768: { slidesPerView: 2 },
                                1024: { slidesPerView: 3 },
                            }}
                            className="my-happy-swiper"
                        >
                            <SwiperSlide>
                                <div className="happy-card">
                                    <div className="happy-upper">
                                        <div className="stars">
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                        </div>
                                        <div className="happy-card-title">Best Online Fashion Site</div>
                                        <div className="happy-card-text">" I always find something stylish and<br />
                                            affordable on this web fashion site "</div>
                                        <div className="happy-card-name">Robert smith</div>
                                        <div className="happy-card-country">Customer from USA</div>
                                    </div>
                                    <div className="happy-lower">
                                        <div className="client-img">
                                            <img src="/imgs/img-p2.png" alt="client-img-1" />
                                        </div>
                                        <div className="client-name">Jersey thong body</div>
                                        <div className="client-price">$105.95</div>
                                        <div className="hover-icon"><i className="fa-solid fa-location-arrow"></i></div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="happy-card">
                                    <div className="happy-upper">
                                        <div className="stars">
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                        </div>
                                        <div className="happy-card-title">Great Selection and Quality</div>
                                        <div className="happy-card-text">"I love the variety of styles and the high-<br />
                                            quality clothing on this web fashion site."</div>
                                        <div className="happy-card-name">Allen Lyn</div>
                                        <div className="happy-card-country">Customer from France</div>
                                    </div>
                                    <div className="happy-lower">
                                        <div className="client-img">
                                            <img src="/imgs/img-p3.png" alt="client-img-1" />
                                        </div>
                                        <div className="client-name">Ribbed modal T-shirt</div>
                                        <div className="client-price">$18.95</div>
                                        <div className="hover-icon"><i className="fa-solid fa-location-arrow"></i></div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="happy-card">
                                    <div className="happy-upper">
                                        <div className="stars">
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                        </div>
                                        <div className="happy-card-title">Best Customer Service</div>
                                        <div className="happy-card-text">"I love the variety of styles and the high-<br />
                                            quality clothing on this web fashion site."</div>
                                        <div className="happy-card-name">Hellen Ase</div>
                                        <div className="happy-card-country">Customer from Japan</div>
                                    </div>
                                    <div className="happy-lower">
                                        <div className="client-img">
                                            <img src="/imgs/img-p4.png" alt="client-img-1" />
                                        </div>
                                        <div className="client-name">Cotton jersey top</div>
                                        <div className="client-price">$7.95</div>
                                        <div className="hover-icon"><i className="fa-solid fa-location-arrow"></i></div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="happy-card">
                                    <div className="happy-upper">
                                        <div className="stars">
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                        </div>
                                        <div className="happy-card-title">Great Selection and Quality</div>
                                        <div className="happy-card-text">"I love the variety of styles and the high-<br />
                                            quality clothing on this web fashion site."</div>
                                        <div className="happy-card-name">Hellen Ase</div>
                                        <div className="happy-card-country">Customer from Japan</div>
                                    </div>
                                    <div className="happy-lower">
                                        <div className="client-img">
                                            <img src="/imgs/img-p5.png" alt="client-img-1" />
                                        </div>
                                        <div className="client-name">Ribbed modal T-shirt</div>
                                        <div className="client-price">$16.95</div>
                                        <div className="hover-icon"><i className="fa-solid fa-location-arrow"></i></div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                        <button className="happy-nav-btn happy-prev"><i className="fa-solid fa-chevron-left"></i></button>
                        <button className="happy-nav-btn happy-next"><i className="fa-solid fa-chevron-right"></i></button>
                    </div>
                </div>
            </section>

            <div className="Cart-swiper">
                <h2 className="Cart-swiper-title text-center">You may also like</h2>
                <div className="Cart-swiper-container-relative">
                    <Swiper
                        modules={[Navigation]}
                        navigation={{
                            prevEl: '.cart-swiper-prev',
                            nextEl: '.cart-swiper-next',
                        }}
                        slidesPerView={4}
                        spaceBetween={30}
                        breakpoints={{
                            320: { slidesPerView: 1 },
                            640: { slidesPerView: 2 },
                            991: { slidesPerView: 3 },
                            1200: { slidesPerView: 4 },
                        }}
                        className="my-cart-swiper"
                    >
                        {productsData.slice(0, 6).map((product) => {
                            const isWishlisted = isInWishlist(product.id);
                            return (
                                <SwiperSlide key={product.id}>
                                    <div className="product-card">
                                        <div className="product-imgs">
                                            <img src={product.img} alt={product.name} />
                                            {product.extraImgs && product.extraImgs.length > 0 && (
                                                <div className="extra-imgs">
                                                    {product.extraImgs.map((eimg, idx) => (
                                                        <img key={idx} src={eimg} alt={`extra-${idx}`} />
                                                    ))}
                                                </div>
                                            )}
                                            <div className="product-icons">
                                                <i
                                                    className="fa-solid fa-bag-shopping"
                                                    onClick={() => addToCart(product.id, product.colors?.[0] || null, product.sizes?.[0] || null)}
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    <span className="notes">Quick add</span>
                                                </i>
                                                <i
                                                    className={`${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart ${isWishlisted ? 'active-wishlist' : ''}`}
                                                    onClick={() => toggleWishlist(product.id)}
                                                    style={{ cursor: 'pointer', color: isWishlisted ? '#ea3d3d' : '' }}
                                                >
                                                    <span className="notes">{isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}</span>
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
                                        <div className="product-name" style={{ marginTop: '15px', fontWeight: '500', fontSize: '15px' }}>{product.name}</div>
                                        <div className="product-price" style={{ marginTop: '5px', fontWeight: '600', fontSize: '14px' }}>{product.price}</div>
                                        {product.colors && product.colors.length > 0 && (
                                            <div className="product-color" style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
                                                {product.colors.map((col, idx) => (
                                                    <i key={idx} className="fa-solid fa-circle" style={{ color: col, fontSize: '12px' }}></i>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>
                    <button className="cart-swiper-nav-btn cart-swiper-prev"><i className="fa-solid fa-chevron-left"></i></button>
                    <button className="cart-swiper-nav-btn cart-swiper-next"><i className="fa-solid fa-chevron-right"></i></button>
                </div>
            </div>
        </div>
    );
};

export default Cart;