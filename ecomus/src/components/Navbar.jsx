import { Link, useLocation } from "react-router-dom"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import { useState } from 'react';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';
import "./Navbar.css"
import { useWishlist } from "../context/WishlistContext"
import { useCart } from "../context/CartContext"

const Navbar = () => {
    const { wishlist } = useWishlist();
    const { cartItemCount } = useCart();
    const location = useLocation();
    const isHome = location.pathname === "/";
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [openMenus, setOpenMenus] = useState({});

    const toggleSubmenu = (key) => {
        setOpenMenus(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <header className={`header-wrapper ${isHome ? 'transparent-navbar' : ''}`}>
            <div className="top-bar">
                <div className="top-bar-container">
                    <div className="social-links">
                        <Link to="#"><i className="fa-brands fa-facebook-f"></i></Link>
                        <Link to="#"><i className="fa-brands fa-x-twitter"></i></Link>
                        <Link to="#"><i className="fa-brands fa-instagram"></i></Link>
                        <Link to="#"><i className="fa-brands fa-tiktok"></i></Link>
                        <Link to="#"><i className="fa-brands fa-pinterest"></i></Link>
                    </div>

                    <Swiper
                        modules={[Autoplay, EffectFade]}
                        effect="fade"
                        fadeEffect={{ crossFade: true }}
                        loop={true}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        className="Navbar-swiper"
                    >
                        <SwiperSlide>
                            <div className="announcement-text">
                                Summer sale discount off 70%
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="announcement-text">
                                Time to refresh your wardrobe.
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="announcement-text">
                                Spring Fashion Sale<button className="shop-btn">Shop now <i className="fa-solid fa-arrow-trend-up"></i></button>
                            </div>
                        </SwiperSlide>
                    </Swiper>

                    <div className="top-bar-right">
                        <div className="currency-lang">
                            <select className="dropdown-select">
                                <option>USD</option>
                                <option>EUR</option>
                                <option>EUR</option>
                                <option>VND</option>
                            </select>
                        </div>
                        <div className="language-select">
                            <select className="dropdown-select">
                                <option>English</option>
                                <option>العربية</option>
                                <option>简体中文</option>
                                <option>اردو</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <nav className="main-navbar">
                <div className="nav-container">
                    <button className="hamburger-btn" onClick={() => setSidebarOpen(true)}>
                        <i className="fa-solid fa-bars"></i>
                    </button>
                    <div className="nav-logo">
                        <img src="/imgs/logo.svg" alt="logo" />
                    </div>

                    <ul className="nav-links">
                        <li><Link to="/">Home <i className="fa-solid fa-chevron-down"></i></Link>

                            <ul className="dropdown-imgs">
                                <li className="Home-functions">
                                    <div className="Home-imgs-box">
                                        <img src="/imgs/home-01.jpg" alt="home-01" />
                                        <span className="New-tag">NEW</span>
                                        <span className="trend-btn">Trend</span>
                                    </div>
                                    <h4 className="Home-title">Home Fashion 01</h4>
                                </li>
                                <li className="Home-functions">
                                    <div className="Home-imgs-box">
                                        <img src="/imgs/home-multi-brand.jpg" alt="home-01" />
                                        <span className="New-tag">NEW</span>
                                        <span className="Hot-btn">Hot</span>
                                    </div>
                                    <h4 className="Home-title">Home Multi Brand</h4>
                                </li>
                                <li className="Home-functions">
                                    <div className="Home-imgs-box">
                                        <img src="/imgs/home-02.jpg" alt="home-02" />
                                        <span className="Hot-btn">Hot</span>
                                    </div>
                                    <h4 className="Home-title">Home Fashion 02</h4>
                                </li>
                                <li className="Home-functions">
                                    <div className="Home-imgs-box">
                                        <img src="/imgs/home-03.jpg" alt="home-03" />
                                    </div>
                                    <h4 className="Home-title">Home Fashion 03</h4>
                                </li>
                                <li className="Home-functions">
                                    <div className="Home-imgs-box">
                                        <img src="/imgs/home-04.jpg" alt="home-04" />
                                    </div>
                                    <h4 className="Home-title">Home Fashion 04</h4>
                                </li>
                                <li className="Home-functions">
                                    <div className="Home-imgs-box">
                                        <img src="/imgs/home-05.jpg" alt="home-05" />
                                    </div>
                                    <h4 className="Home-title">Home Fashion 05</h4>
                                </li>
                                <li className="Home-functions">
                                    <div className="Home-imgs-box">
                                        <img src="/imgs/home-06.jpg" alt="home-06" />
                                    </div>
                                    <h4 className="Home-title">Home Fashion 06</h4>
                                </li>
                                <li className="Home-functions">
                                    <div className="Home-imgs-box">
                                        <img src="/imgs/home-drinkwear.png" alt="home-drinkwear" />
                                        <span className="New-btn">New</span>
                                    </div>
                                    <h4 className="Home-title">Home Drinkwear</h4>
                                </li>
                                <li className="Home-functions">
                                    <div className="Home-imgs-box">
                                        <img src="/imgs/home-supplement.png" alt="home-supplement" />
                                        <span className="New-btn">New</span>
                                    </div>
                                    <h4 className="Home-title">Home Supplement</h4>
                                </li>
                                <li className="Home-functions">
                                    <div className="Home-imgs-box">
                                        <img src="/imgs/home-personalized-pod.jpg" alt="home-personalized-pod" />
                                    </div>
                                    <h4 className="Home-title">Home Personalized Pod</h4>
                                </li>
                                <li className="Home-functions">
                                    <div className="Home-imgs-box">
                                        <img src="/imgs/home-pickleball.png" alt="home-pickleball" />
                                    </div>
                                    <h4 className="Home-title">Home Pickleball</h4>
                                </li>
                                <li className="Home-functions">
                                    <div className="Home-imgs-box">
                                        <img src="/imgs/home-ceramic.png" alt="home-ceramic" />
                                    </div>
                                    <h4 className="Home-title">Home Ceramic</h4>
                                </li>
                            </ul>
                        </li>
                        <li><Link to="/shop">Shop <i className="fa-solid fa-chevron-down"></i></Link>
                            <div className="shop-dropdown-menu">
                                <ul className="SHOP-LAYOUTS">
                                    <div className="Shop-title">SHOP LAYOUTS</div>
                                    <li className="shop-list">
                                        <Link to="#">Default</Link>
                                        <Link to="#">Left sidebar</Link>
                                        <Link to="#">Right sidebar</Link>
                                        <Link to="#">Fullwidth</Link>
                                        <Link to="#">Sub collection</Link>
                                        <Link to="#">Collections list</Link>
                                    </li>
                                </ul>
                                <ul className="SHOP-LAYOUTS">
                                    <div className="Shop-title">FEATURES</div>
                                    <li className="shop-list">
                                        <Link to="#">Pagination links</Link>
                                        <Link to="#">Pagination loadmore</Link>
                                        <Link to="#">Pagination infinite scrolling</Link>
                                        <Link to="#">Filter sidebar</Link>
                                        <Link to="#">Filter hidden</Link>
                                    </li>
                                </ul>
                                <ul className="SHOP-LAYOUTS">
                                    <div className="Shop-title">PRODUCT STYLES</div>
                                    <li className="shop-list">
                                        <Link to="#">Product style 01</Link>
                                        <Link to="#">Product style 02</Link>
                                        <Link to="#">Product style 03</Link>
                                        <Link to="#">Product style 04</Link>
                                        <Link to="#">Product style 05</Link>
                                        <Link to="#">Product style 06</Link>
                                        <Link to="#">Product style 07</Link>
                                    </li>
                                </ul>
                                <div className="Shop-imgs">
                                    <div className="shop-img-cart">
                                        <img src="/imgs/collection-1.jpg" alt="collection-1" />
                                        <button className="Shop-view-btn">Men</button>
                                    </div>
                                    <div className="shop-img-card">
                                        <img src="/imgs/collection-2.jpg" alt="collection-2" />
                                        <button className="Shop-view-btn">Women</button>
                                    </div>
                                </div>
                            </div>
                        </li>
                        <li className="nav-item-dropdown">
                            <Link to="/products">Products <i className="fa-solid fa-chevron-down"></i></Link>
                            <div className="products-dropdown-menu">
                                <ul className="SHOPLAYOUTS">
                                    <div className="Shop-title">PRODUCT LAYOUTS</div>
                                    <li className="shop-list">
                                        <Link to="#">Product default</Link>
                                        <Link to="#">Product grid 1</Link>
                                        <Link to="#">Product grid 2</Link>
                                        <Link to="#">Product stacked</Link>
                                        <Link to="#">Product right thumbnails</Link>
                                        <Link to="#">Product bottom thumbnails</Link>
                                        <Link to="#">Product drawer sidebar</Link>
                                        <Link to="#">Product description accordion</Link>
                                        <Link to="#">Product description list</Link>
                                        <Link to="#">Product description vertical</Link>
                                    </li>
                                </ul>
                                <ul className="SHOP-LAYOUTS">
                                    <div className="Shop-title">PRODUCT DETAILS</div>
                                    <li className="shop-list">
                                        <Link to="#">Product inner zoom</Link>
                                        <Link to="#">Product zoom magnifier</Link>
                                        <Link to="#">Product no zoom</Link>
                                        <Link to="#">Product photoswipe popup</Link>
                                        <Link to="#">Product external zoom and photoswipe popup</Link>
                                        <Link to="#">Product video</Link>
                                        <Link to="#">Product 3D, AR models</Link>
                                        <Link to="#">Product options & customizer</Link>
                                        <Link to="#">Advanced product types</Link>
                                        <Link to="#">Recipient information form for gift card products</Link>
                                    </li>
                                </ul>
                                <ul className="SHOP-LAYOUTS">
                                    <div className="Shop-title">PRODUCT SWATCHS</div>
                                    <li className="shop-list">
                                        <Link to="#">Product color swatch</Link>
                                        <Link to="#">Product rectangle</Link>
                                        <Link to="#">Product rectangle color</Link>
                                        <Link to="#">Product swatch image</Link>
                                        <Link to="#">Product swatch image rounded</Link>
                                        <Link to="#">Product swatch dropdown</Link>
                                        <Link to="#">Product swatch dropdown color</Link>
                                    </li>
                                </ul>
                                <ul className="SHOP-LAYOUTS">
                                    <div className="Shop-title">PRODUCT FEATURES</div>
                                    <li className="shop-list">
                                        <Link to="#">Frequently bought together</Link>
                                        <Link to="#">Frequently bought together 2</Link>
                                        <Link to="#">Product upsell features</Link>
                                        <Link to="#">Product pre-orders</Link>
                                        <Link to="#">Back in stock notification</Link>
                                        <Link to="#">Product pickup</Link>
                                        <Link to="#">Variant images grouped</Link>
                                        <Link to="#" className="link-with-badge">Complimentary products <span className="New-badge-inline">New</span></Link>
                                        <Link to="#" className="link-with-badge">Quick order list <span className="New-badge-inline">New</span></Link>
                                        <Link to="#" className="link-with-badge">Volume Discount <span className="New-badge-inline">New</span></Link>
                                        <Link to="#" className="link-with-badge">Volume Discount Grid <span className="New-badge-inline">New</span></Link>
                                        <Link to="#">Buy X Get Y</Link>
                                    </li>
                                </ul>
                                <div className="Product-swiper-wrapper">
                                    <div className="Shop-title">
                                        BEST SELLER
                                    </div>
                                    <Swiper slidesPerView={2} spaceBetween={20} className="menu-product-swiper">
                                        <SwiperSlide>
                                            <div className="product-card">
                                                <div className="product-imgs">
                                                    <img src="/imgs/white-1.jpg" alt="product-1" />
                                                    <div className="extra-imgs">
                                                        <img src="/imgs/black-1.jpg" alt="black-1" />
                                                        <img src="/imgs/orange-1.jpg" alt="orange-1" />
                                                    </div>
                                                    <div className="product-icons">
                                                        <i className="fa-solid fa-bag-shopping"><span className="notes">Quick add</span></i>
                                                        <i className="fa-regular fa-heart"><span className="notes">Add to Wishlist</span></i>
                                                        <i className="fa-solid fa-code-compare"><span className="notes">Add to Compare</span></i>
                                                        <i className="fa-regular fa-eye"><span className="notes">Quick view</span></i>
                                                    </div>
                                                    <div className="product-size">
                                                        <p><span className="size">S</span> <span className="size">M</span> <span className="size">L</span> <span className="size">XL</span></p>
                                                    </div>
                                                </div>
                                                <div className="product-name">Ribbed Tank Top</div>
                                                <div className="product-price">$16.95</div>
                                                <div className="product-color">
                                                    <i className="fa-solid fa-circle" style={{ color: "orange" }}></i>
                                                    <i className="fa-solid fa-circle" style={{ color: "black" }}></i>
                                                    <i className="fa-solid fa-circle" style={{ color: "white" }}></i>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                        <SwiperSlide>
                                            <div className="product-card">
                                                <div className="product-imgs">
                                                    <img src="/imgs/white-3.jpg" alt="product-3" />
                                                    <div className="extra-imgs">
                                                        <img src="/imgs/white-4.jpg" alt="white-4" />
                                                    </div>
                                                    <div className="product-icons">
                                                        <i className="fa-solid fa-bag-shopping"><span className="notes">Quick add</span></i>
                                                        <i className="fa-regular fa-heart"><span className="notes">Add to Wishlist</span></i>
                                                        <i className="fa-solid fa-code-compare"><span className="notes">Add to Compare</span></i>
                                                        <i className="fa-regular fa-eye"><span className="notes">Quick view</span></i>
                                                    </div>
                                                </div>
                                                <div className="product-name">Oversized Printed T-shirt</div>
                                                <div className="product-price">$10.00</div>
                                            </div>
                                        </SwiperSlide>
                                        <SwiperSlide>
                                            <div className="product-card">
                                                <div className="product-imgs">
                                                    <img src="/imgs/white-2.jpg" alt="product-4" />
                                                    <div className="extra-imgs">
                                                        <img src="/imgs/pink-1.jpg" alt="pink-1" />
                                                        <img src="/imgs/black-2.jpg" alt="black-2" />
                                                    </div>
                                                    <div className="product-icons">
                                                        <i className="fa-solid fa-bag-shopping"><span className="notes">Quick add</span></i>
                                                        <i className="fa-regular fa-heart"><span className="notes">Add to Wishlist</span></i>
                                                        <i className="fa-solid fa-code-compare"><span className="notes">Add to Compare</span></i>
                                                        <i className="fa-regular fa-eye"><span className="notes">Quick view</span></i>
                                                    </div>
                                                    <div className="product-size">
                                                        <p><span className="size">S</span> <span className="size">M</span> <span className="size">L</span> <span className="size">XL</span></p>
                                                    </div>
                                                </div>
                                                <div className="product-name">Oversized Printed T-shirt</div>
                                                <div className="product-price">$16.95</div>
                                                <div className="product-color">
                                                    <i className="fa-solid fa-circle" style={{ color: "white" }}></i>
                                                    <i className="fa-solid fa-circle" style={{ color: "pink" }}></i>
                                                    <i className="fa-solid fa-circle" style={{ color: "black" }}></i>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                        <SwiperSlide>
                                            <div className="product-card">
                                                <div className="product-imgs">
                                                    <img src="/imgs/brown-2.jpg" alt="product-5" />
                                                    <div className="extra-imgs">
                                                        <img src="/imgs/white-5.jpg" alt="white-5" />
                                                    </div>
                                                    <div className="product-icons">
                                                        <i className="fa-solid fa-bag-shopping"><span className="notes">Quick add</span></i>
                                                        <i className="fa-regular fa-heart"><span className="notes">Add to Wishlist</span></i>
                                                        <i className="fa-solid fa-code-compare"><span className="notes">Add to Compare</span></i>
                                                        <i className="fa-regular fa-eye"><span className="notes">Quick view</span></i>
                                                    </div>
                                                    <div className="product-size">
                                                        <p><span className="size">S</span> <span className="size">M</span> <span className="size">L</span> <span className="size">XL</span></p>
                                                    </div>
                                                </div>
                                                <div className="product-name">V-neck linen T-shirt</div>
                                                <div className="product-price">$114.95</div>
                                                <div className="product-color">
                                                    <i className="fa-solid fa-circle" style={{ color: "brown" }}></i>
                                                    <i className="fa-solid fa-circle" style={{ color: "white" }}></i>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    </Swiper>
                                </div>
                            </div>
                        </li>
                        <li className="standard-dropdown-item">
                            <Link to="/pages">Pages <i className="fa-solid fa-chevron-down"></i></Link>
                            <ul className="standard-dropdown-menu">
                                <li><Link to="/pages/about">About us</Link></li>
                                <li className="has-submenu">
                                    <Link to="#">Brands <i className="fa-solid fa-angle-right"></i></Link>
                                    <ul className="sub-dropdown">
                                        <li><Link to="/pages/brand" className="link-with-badge">Brands <span className="New-badge-inline">New</span></Link></li>
                                        <li><Link to="/pages/brand-v2">Brand V2</Link></li>
                                    </ul>
                                </li>
                                <li className="has-submenu">
                                    <Link to="#">Contact <i className="fa-solid fa-angle-right"></i></Link>
                                    <ul className="sub-dropdown">
                                        <li><Link to="/pages/contact-1">Contact 1</Link></li>
                                        <li><Link to="/pages/contact-2">Contact 2</Link></li>
                                    </ul>
                                </li>
                                <li className="has-submenu">
                                    <Link to="#">FAQ <i className="fa-solid fa-angle-right"></i></Link>
                                    <ul className="sub-dropdown">
                                        <li><Link to="/pages/faq-1">FAQ 1</Link></li>
                                        <li><Link to="/pages/faq-2">FAQ 2</Link></li>
                                    </ul>
                                </li>
                                <li className="has-submenu">
                                    <Link to="#">Store <i className="fa-solid fa-angle-right"></i></Link>
                                    <ul className="sub-dropdown">
                                        <li><Link to="/pages/store">Our Store</Link></li>
                                        <li><Link to="/pages/store-locker">Store locker</Link></li>
                                    </ul>
                                </li>
                                <li><Link to="/pages/timeline" className="link-with-badge">Timeline <span className="New-badge-inline">New</span></Link></li>
                                <li><Link to="/pages/cart">View cart</Link></li>
                                <li><Link to="/pages/checkout">Check out</Link></li>
                                <li className="has-submenu">
                                    <Link to="#">Payment <i className="fa-solid fa-angle-right"></i></Link>
                                    <ul className="sub-dropdown">
                                        <li><Link to="/pages/payment-confirm">Payment Confirmation</Link></li>
                                        <li><Link to="/pages/payment-failure">Payment Failure</Link></li>
                                    </ul>
                                </li>
                                <li className="has-submenu">
                                    <Link to="#">My account <i className="fa-solid fa-angle-right"></i></Link>
                                    <ul className="sub-dropdown">
                                        <li><Link to="/pages/my-account">My account</Link></li>
                                        <li><Link to="/pages/orders">My order</Link></li>
                                        <li><Link to="/wishlist">My wishlist</Link></li>
                                        <li><Link to="/pages/address">My Address</Link></li>
                                        <li><Link to="/pages/address-details">My Address details</Link></li>
                                        <li><Link to="/pages/order-details">My Order details</Link></li>
                                    </ul>
                                </li>
                                <li><Link to="/pages/invoice">Invoice</Link></li>
                                <li><Link to="/pages/404">404</Link></li>
                                <li><Link to="/pages/icons">Icons</Link></li>
                            </ul>
                        </li>
                        <li className="standard-dropdown-item"><Link to="/blog">Blog <i className="fa-solid fa-chevron-down"></i></Link>
                            <ul className="standard-dropdown-menu">
                                <li><Link to="/blog/blog-1">Grid layout</Link></li>
                                <li><Link to="/blog/blog-2">Left sidebar</Link></li>
                                <li><Link to="/blog/blog-3">Right sidebar</Link></li>
                                <li><Link to="/blog/blog-4">Blog list</Link></li>
                                <li><Link to="/blog/blog-5">Single Post</Link></li>
                            </ul></li>
                        <li><Link to="/buy">Buy now</Link></li>
                    </ul>

                    <div className="nav-icons">
                        <button className="icon-btn"><i className="fa-solid fa-magnifying-glass"></i></button>
                        <button className="icon-btn"><i className="fa-regular fa-user"></i></button>
                        <Link to="/wishlist" className="icon-btn icon-with-badge">
                            <i className="fa-regular fa-heart"></i>
                            <span className="badge badge-red">{wishlist.length}</span>
                        </Link>
                        <Link to="/cart" className="icon-btn icon-with-badge">
                            <i className="fa-solid fa-bag-shopping"></i>
                            <span className="badge badge-red">{cartItemCount}</span>
                        </Link>
                    </div>
                </div>
            </nav>

            <nav className="mob-bottom-nav" id="mobile-nav">
                <ul>
                    <li><Link to="/shop"><i className="fa-solid fa-house"></i> Shop</Link></li>
                    <li><Link to="/search"><i className="fa-solid fa-magnifying-glass"></i> Search</Link></li>
                    <li><Link to="/pages/my-account"><i className="fa-solid fa-layer-group"></i> Account</Link></li>
                    <li><Link to="/wishlist"><i className="fa-solid fa-heart"></i> Wishlist</Link></li>
                    <li><Link to="/pages/cart"><i className="fa-solid fa-bag-shopping"></i> Cart</Link></li>
                </ul>
            </nav>
            {sidebarOpen && <div className="sidebar-overlay" id="sidebarOverlay" onClick={() => setSidebarOpen(false)}></div>}
            <div className={`mobile-sidebar ${sidebarOpen ? 'open' : ''}`} id="mobileSidebar">
                <button className="sidebar-close" onClick={() => setSidebarOpen(false)}><i className="fa-solid fa-xmark"></i></button>
                <ul className="sidebar-menu">
                    <li className="sidebar-item has-submenu">
                        <div className="sidebar-item-header">
                            <a href="#">Home</a>
                            <button className="submenu-toggle" onClick={() => toggleSubmenu('home')}><i className={`fa-solid ${openMenus.home ? 'fa-minus' : 'fa-plus'}`}></i></button>
                        </div>
                        <ul className={`sidebar-submenu ${openMenus.home ? 'open' : ''}`}>
                            <li className="sidebar-item"><a href="#">Home Fashion 01</a></li>
                            <li className="sidebar-item"><a href="#">Home Fashion 02</a></li>
                            <li className="sidebar-item"><a href="#">Home Fashion 03</a></li>
                            <li className="sidebar-item"><a href="#">Home Fashion 04</a></li>
                            <li className="sidebar-item"><a href="#">Home Fashion 05</a></li>
                            <li className="sidebar-item"><a href="#">Home Fashion 06</a></li>
                            <li className="sidebar-item"><a href="#">Home Fashion 07</a></li>
                            <li className="sidebar-item"><a href="#">Home Fashion 08</a></li>
                        </ul>
                    </li>
                    <li className="sidebar-item has-submenu">
                        <div className="sidebar-item-header">
                            <a href="#">Shop</a>
                            <button className="submenu-toggle" onClick={() => toggleSubmenu('shop')}><i className={`fa-solid ${openMenus.shop ? 'fa-minus' : 'fa-plus'}`}></i></button>
                        </div>
                        <ul className={`sidebar-submenu ${openMenus.shop ? 'open' : ''}`}>
                        <li className="sidebar-item has-submenu">
                            <div className="sidebar-item-header">
                                <a href="#">Shop Layouts</a>
                                <button className="submenu-toggle" onClick={() => toggleSubmenu('shopLayouts')}><i className={`fa-solid ${openMenus.shopLayouts ? 'fa-minus' : 'fa-plus'}`}></i></button>
                            </div>
                            <ul className={`sidebar-submenu ${openMenus.shopLayouts ? 'open' : ''}`}>
                                <li className="sidebar-item"><a href="#">Default</a></li>
                                <li className="sidebar-item"><a href="#">Left Sidebar</a></li>
                                <li className="sidebar-item"><a href="#">Right Sidebar</a></li>
                                <li className="sidebar-item"><a href="#">Fullwidth</a></li>
                                <li className="sidebar-item"><a href="#">Sub Collection</a></li>
                                <li className="sidebar-item"><a href="#">Collections List</a></li>
                            </ul>
                        </li>
                        <li className="sidebar-item has-submenu">
                            <div className="sidebar-item-header">
                                <a href="#">Features</a>
                                <button className="submenu-toggle" onClick={() => toggleSubmenu('features')}><i className={`fa-solid ${openMenus.features ? 'fa-minus' : 'fa-plus'}`}></i></button>
                            </div>
                            <ul className={`sidebar-submenu ${openMenus.features ? 'open' : ''}`}>
                                <li className="sidebar-item"><a href="#">Pagination Links</a></li>
                                <li className="sidebar-item"><a href="#">Pagination Loadmore</a></li>
                                <li className="sidebar-item"><a href="#">Pagination Infinite Scrolling</a></li>
                                <li className="sidebar-item"><a href="#">Filter Sidebar</a></li>
                                <li className="sidebar-item"><a href="#">Filter Hidden</a></li>
                            </ul>
                        </li>
                        <li className="sidebar-item has-submenu">
                            <div className="sidebar-item-header">
                                <a href="#">Product Styles</a>
                                <button className="submenu-toggle" onClick={() => toggleSubmenu('productStyles')}><i className={`fa-solid ${openMenus.productStyles ? 'fa-minus' : 'fa-plus'}`}></i></button>
                            </div>
                            <ul className={`sidebar-submenu ${openMenus.productStyles ? 'open' : ''}`}>
                                <li className="sidebar-item"><a href="#">Product Style 01</a></li>
                                <li className="sidebar-item"><a href="#">Product Style 02</a></li>
                                <li className="sidebar-item"><a href="#">Product Style 03</a></li>
                                <li className="sidebar-item"><a href="#">Product Style 04</a></li>
                                <li className="sidebar-item"><a href="#">Product Style 05</a></li>
                                <li className="sidebar-item"><a href="#">Product Style 06</a></li>
                                <li className="sidebar-item"><a href="#">Product Style 07</a></li>
                            </ul>
                        </li>
                    </ul></li>
                    <li className="sidebar-item has-submenu">
                        <div className="sidebar-item-header">
                            <a href="#">Products</a>
                            <button className="submenu-toggle" onClick={() => toggleSubmenu('products')}><i className={`fa-solid ${openMenus.products ? 'fa-minus' : 'fa-plus'}`}></i></button>
                        </div>
                        <ul className={`sidebar-submenu ${openMenus.products ? 'open' : ''}`}>
                        <li className="sidebar-item has-submenu">
                            <div className="sidebar-item-header">
                                <a href="#">Products Layouts</a>
                                <button className="submenu-toggle" onClick={() => toggleSubmenu('productsLayouts')}><i className={`fa-solid ${openMenus.productsLayouts ? 'fa-minus' : 'fa-plus'}`}></i></button>
                            </div>
                            <ul className={`sidebar-submenu ${openMenus.productsLayouts ? 'open' : ''}`}>
                                <li className="sidebar-item"><a href="#">Product Default</a></li>
                                <li className="sidebar-item"><a href="#">Product Grid 1</a></li>
                                <li className="sidebar-item"><a href="#">Product Grid</a></li>
                                <li className="sidebar-item"><a href="#">Product Stacked</a></li>
                                <li className="sidebar-item"><a href="#">Product Right Thumbnails</a></li>
                                <li className="sidebar-item"><a href="#">Product Bottom Thumbnails</a></li>
                                <li className="sidebar-item"><a href="#">Product Drawer Sidebar</a></li>
                                <li className="sidebar-item"><a href="#">Product Description Accordion</a></li>
                                <li className="sidebar-item"><a href="#">Product Description List</a></li>
                            </ul>
                        </li>
                        <li className="sidebar-item has-submenu">
                            <div className="sidebar-item-header">
                                <a href="#">Producr Details</a>
                                <button className="submenu-toggle" onClick={() => toggleSubmenu('productDetails')}><i className={`fa-solid ${openMenus.productDetails ? 'fa-minus' : 'fa-plus'}`}></i></button>
                            </div>
                            <ul className={`sidebar-submenu ${openMenus.productDetails ? 'open' : ''}`}>
                                <li className="sidebar-item"><a href="#">Product Inner Zoom</a></li>
                                <li className="sidebar-item"><a href="#">Product Zoom Magnifier</a></li>
                                <li className="sidebar-item"><a href="#">Product No Zoom</a></li>
                                <li className="sidebar-item"><a href="#">Product Photoswipe Popup</a></li>
                                <li className="sidebar-item"><a href="#">Product External Zoom  <br />
                                    Photoswipe Popup</a></li>
                                <li className="sidebar-item"><a href="#">Product Video</a></li>
                                <li className="sidebar-item"><a href="#">Product 3D, AR Models</a></li>
                                <li className="sidebar-item"><a href="#">Product Options & Customizer</a></li>
                                <li className="sidebar-item"><a href="#">Advanced Product Types</a></li>
                            </ul>
                        </li>
                        <li className="sidebar-item has-submenu">
                            <div className="sidebar-item-header">
                                <a href="#">Product Swatchs</a>
                                <button className="submenu-toggle" onClick={() => toggleSubmenu('productSwatchs')}><i className={`fa-solid ${openMenus.productSwatchs ? 'fa-minus' : 'fa-plus'}`}></i></button>
                            </div>
                            <ul className={`sidebar-submenu ${openMenus.productSwatchs ? 'open' : ''}`}>
                                <li className="sidebar-item"><a href="#">Product Color Swatch</a></li>
                                <li className="sidebar-item"><a href="#">Product Rectangle</a></li>
                                <li className="sidebar-item"><a href="#">Product Rectangle Color</a></li>
                                <li className="sidebar-item"><a href="#">Product Swatch Image</a></li>
                                <li className="sidebar-item"><a href="#">Product Swatch Image Rounded</a></li>
                                <li className="sidebar-item"><a href="#">Product Swatch Dropdown</a></li>
                                <li className="sidebar-item"><a href="#">Product Swatch Dropdown Color</a></li>
                            </ul>
                        </li>
                        <li className="sidebar-item has-submenu">
                            <div className="sidebar-item-header">
                                <a href="#">Product Features</a>
                                <button className="submenu-toggle" onClick={() => toggleSubmenu('productFeatures')}><i className={`fa-solid ${openMenus.productFeatures ? 'fa-minus' : 'fa-plus'}`}></i></button>
                            </div>
                            <ul className={`sidebar-submenu ${openMenus.productFeatures ? 'open' : ''}`}>
                                <li className="sidebar-item"><a href="#">Product Pre-Orders</a></li>
                                <li className="sidebar-item"><a href="#">Back In Stock Notification</a></li>
                                <li className="sidebar-item"><a href="#">Product Pickup</a></li>
                                <li className="sidebar-item"><a href="#">Variant Images Grouped</a></li>
                                <li className="sidebar-item"><a href="#">Complimentary Products</a></li>
                                <li className="sidebar-item"><a href="#">Quick Order List<span className="New-badge-inline">New</span></a></li>
                                <li className="sidebar-item"><a href="#">Volume Discount<span className="New-badge-inline">New</span></a></li>
                                <li className="sidebar-item"><a href="#">Volume Discount Grid<span className="New-badge-inline">New</span></a></li>
                                <li className="sidebar-item"><a href="#">Buy X Get Y<span className="New-badge-inline">New</span></a></li>
                            </ul>
                        </li>
                    </ul></li>
                    <li className="sidebar-item has-submenu">
                        <div className="sidebar-item-header">
                            <a href="#">Pages</a>
                            <button className="submenu-toggle" onClick={() => toggleSubmenu('pages')}><i className={`fa-solid ${openMenus.pages ? 'fa-minus' : 'fa-plus'}`}></i></button>
                        </div>
                        <ul className={`sidebar-submenu ${openMenus.pages ? 'open' : ''}`}>
                            <li className="sidebar-item"><a href="#">About Us</a></li>
                            <li className="sidebar-item"><a href="#">Brands<span className="New-badge-inline">New</span></a></li>
                            <li className="sidebar-item"><a href="#">Brands V2</a></li>
                            <li className="sidebar-item"><a href="#">Contact 1</a></li>
                            <li className="sidebar-item"><a href="#">Contact 2</a></li>
                            <li className="sidebar-item"><a href="#">FAQ 01</a></li>
                            <li className="sidebar-item"><a href="#">FAQ 02</a></li>
                            <li className="sidebar-item"><a href="#">Our Store</a></li>
                            <li className="sidebar-item"><a href="#">Store Locator</a></li>
                            <li className="sidebar-item"><a href="#">Timeline</a></li>
                            <li className="sidebar-item"><a href="#">View Cart</a></li>
                            <li className="sidebar-item"><a href="#">Check Out</a></li>
                            <li className="sidebar-item"><a href="#">Payment Confirmation</a></li>
                            <li className="sidebar-item"><a href="#">Payment Failure</a></li>
                            <li className="sidebar-item"><a href="#">My Account</a></li>
                            <li className="sidebar-item"><a href="#">Invoice</a></li>
                            <li className="sidebar-item"><a href="#">404</a></li>
                            <li className="sidebar-item"><a href="#">Icons</a></li>
                        </ul>
                    </li>
                    <li className="sidebar-item has-submenu">
                        <div className="sidebar-item-header">
                            <a href="#">Blog</a>
                            <button className="submenu-toggle" onClick={() => toggleSubmenu('blog')}><i className={`fa-solid ${openMenus.blog ? 'fa-minus' : 'fa-plus'}`}></i></button>
                        </div>
                        <ul className={`sidebar-submenu ${openMenus.blog ? 'open' : ''}`}>
                            <li className="sidebar-item"><a href="#">Grid Layout</a></li>
                            <li className="sidebar-item"><a href="#">Left Sidebar</a></li>
                            <li className="sidebar-item"><a href="#">Right Sidebar</a></li>
                            <li className="sidebar-item"><a href="#">Blog List</a></li>
                            <li className="sidebar-item"><a href="#">Single Post</a></li>
                        </ul>
                    </li>
                    <div className="sidebar-item-header">
                        <a href="#">Buy now</a>
                    </div>
                    <div className="sidebar-button">
                        <Link to="/wishlist" className="btn"><i className="fa-solid fa-heart"></i>Wishlist ({wishlist.length})</Link>
                        <button className="btn"><i className="fa-solid fa-magnifying-glass"></i>Search</button>
                    </div>
                    <div className="sidebar-help">
                        <h3 className="heading">Need any help?</h3>
                        <p className="Add">Address: 1234 Fashion Street, Suite 567,<br />
                            New York, NY 10001<br />
                            Email: info@fashionshop.com<br />
                            Phone: (212) 555-1234</p>
                    </div>
                    <div className="sidebar-login">
                        <button className="btn-login"><i className="fa-regular fa-user"></i>Login</button>
                    </div>
                    <div className="top-bar-right">
                        <div className="currency-lang">
                            <select className="dropdown-select">
                                <option>USD</option>
                                <option>EUR</option>
                                <option>EUR</option>
                                <option>VND</option>
                            </select>
                        </div>
                        <div className="language-select">
                            <select className="dropdown-select">
                                <option>English</option>
                                <option>العربية</option>
                                <option>简体中文</option>
                                <option>اردو</option>
                            </select>
                        </div>
                    </div>
                </ul>
            </div>
        </header >
    )
}

export default Navbar
