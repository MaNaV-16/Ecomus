import "./Home.css"
import React, { useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Autoplay, Navigation } from "swiper/modules"

import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/navigation"
import { productsData } from "../data/products"
import { useWishlist } from "../context/WishlistContext"
import { useQuickView } from "../context/QuickViewContext"
import { useCompare } from "../context/CompareContext"
import { useCart } from "../context/CartContext"

const Home = () => {
  const [showAllBestSellers, setShowAllBestSellers] = useState(false);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { openQuickView } = useQuickView();
  const { addToCompare } = useCompare();
  const { addToCart } = useCart();


  return (
    <>
      <div className="home-page-wrapper">
        <div className="home-container">
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="home-swiper"
          >
            <SwiperSlide>
              <div className="home-slide">
                <img src="/imgs/fashion-slideshow-01.jpg" alt="home-01" />
                <div className="home-text">
                  <h2 className="Home-text">Glamorous <br /> Glam</h2>
                  <p className="Home-write">From casual to formal, we've got you covered</p>
                  <button className="ShopNow-btn">Shop collection <i className="fa-solid fa-chevron-right"></i></button>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="home-slide">
                <img src="/imgs/fashion-slideshow-02.jpg" alt="home-02" />
                <div className="home-text">
                  <h2 className="Home-text">Simple <br /> Style</h2>
                  <p className="Home-write">From casual to formal, we've got you covered</p>
                  <button className="ShopNow-btn">Shop collection <i className="fa-solid fa-chevron-right"></i></button>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="home-slide">
                <img src="/imgs/fashion-slideshow-03.jpg" alt="home-03" />
                <div className="home-text">
                  <h2 className="Home-text">Glamorous <br /> Glam</h2>
                  <p className="Home-write">From casual to formal, we've got you covered</p>
                  <button className="ShopNow-btn">Shop collection <i className="fa-solid fa-chevron-right"></i></button>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        <div className="Side-bar">
          <div className="side-bar-text">
            <span><i className="fa-solid fa-bolt"></i> Spring Clearance Event: Save Up to 70%</span>
            <span><i className="fa-solid fa-bolt"></i> Spring Clearance Event: Save Up to 70%</span>
            <span><i className="fa-solid fa-bolt"></i> Spring Clearance Event: Save Up to 70%</span>
            <span><i className="fa-solid fa-bolt"></i> Spring Clearance Event: Save Up to 70%</span>
            <span><i className="fa-solid fa-bolt"></i> Spring Clearance Event: Save Up to 70%</span>
            <span><i className="fa-solid fa-bolt"></i> Spring Clearance Event: Save Up to 70%</span>
            <span><i className="fa-solid fa-bolt"></i> Spring Clearance Event: Save Up to 70%</span>
            <span><i className="fa-solid fa-bolt"></i> Spring Clearance Event: Save Up to 70%</span>
          </div>
        </div>

        <div className="shop-categories">
          <div className="shop-cate-title">
            <div className="Shop-side-btn">
              <button className="arrow-btn prev-cate-btn"><i className="fa-solid fa-angle-left"></i></button>
              <button className="arrow-btn next-cate-btn"><i className="fa-solid fa-angle-right"></i></button>
            </div>
            <h3 className="shop-title-text">SHOP BY CATEGORIES</h3>
          </div>

          <div className="shop-categories-content">
            <Swiper
              modules={[Navigation]}
              navigation={{
                prevEl: '.prev-cate-btn',
                nextEl: '.next-cate-btn',
              }}
              slidesPerView={3}
              spaceBetween={20}
              breakpoints={{
                320: { slidesPerView: 1 },
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              className="category-cards-swiper"
            >
              <SwiperSlide>
                <div className="category-card">
                  <div className="category-img-box">
                    <img src="/imgs/collection-17.jpg" alt="Clothing" />
                  </div>
                  <span className="category-label">Clothing</span>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="category-card">
                  <div className="category-img-box">
                    <img src="/imgs/collection-14.jpg" alt="Sunglasses" />
                  </div>
                  <span className="category-label">Sunglasses</span>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="category-card">
                  <div className="category-img-box">
                    <img src="/imgs/collection-18.jpg" alt="Bags" />
                  </div>
                  <span className="category-label">Bags</span>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="category-card">
                  <div className="category-img-box">
                    <img src="/imgs/collection-15.jpg" alt="Fashion" />
                  </div>
                  <span className="category-label">Fashion</span>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="category-card">
                  <div className="category-img-box">
                    <img src="/imgs/collection-20.jpg" alt="Accessories" />
                  </div>
                  <span className="category-label">Accessories</span>
                </div>
              </SwiperSlide>
            </Swiper>
            <div className="discovery-card">
              <p className="discovery-text">Discovery all new items</p>
              <div className="discovery-arrow">
                <i className="fa-solid fa-arrow-up-right-from-square"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="Best-Seller-wrapper">
        <div className="best-Seller-title">
          <h2 className="heading-one text-center">Best Seller</h2>
          <h4 className="heading-two text-center">Shop the Latest Styles: Stay ahead of the curve with our newest arrivals</h4>
        </div>
        <div className="best-products">
          {(showAllBestSellers ? productsData : productsData.slice(0, 8)).map((product) => {
            const isWishlisted = isInWishlist(product.id);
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

          <button 
            className="load-more-btn" 
            onClick={() => setShowAllBestSellers(!showAllBestSellers)}
          >
            {showAllBestSellers ? 'Load Less' : 'Load More'}
          </button>
        </div>
      </section>

      <section className="Shop-look">
        <div className="Shop-look-wrapper">
          <h2 className="Shop-look-title">Shop the look</h2>
          <p className="Shop-look-text">Inspire and let yourself be inspired, from one unique fashion to another.</p>
          <div className="Shop-look-imgs">
            <div className="Shop-look-item">
              <img src="/imgs/lookbook-3.jpg" alt="lookbook-3" />
              <div className="hotspot hotspot-1"></div>
              <div className="hotspot hotspot-2"></div>
            </div>
            <div className="Shop-look-item">
              <img src="/imgs/lookbook-4.jpg" alt="lookbook-4" />
              <div className="hotspot hotspot-3"></div>
            </div>
          </div>
        </div>
      </section>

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

      <section className="Brands-section">
        <div className="Brands-content">
          <img src="/imgs/brand-01.png" alt="brand-1" />
          <img src="/imgs/brand-02.png" alt="brand-2" />
          <img src="/imgs/brand-03.png" alt="brand-3" />
          <img src="/imgs/brand-04.png" alt="brand-4" />
          <img src="/imgs/brand-05.png" alt="brand-5" />
          <img src="/imgs/brand-06.png" alt="brand-6" />
        </div>
      </section>

      <section className="Shop-gram-section">
        <div className="Shop-gram-title">
          <h2 className="shop-gram text-center">Shop Gram</h2>
          <p className="shop-gram text-center">Inspire and let yourself be inspired, from one unique fashion to another.</p>
          <div className="Shop-gram-content">
            <div className="Shop-gram-img">
              <img src="/imgs/gallery-7.jpg" alt="img-gallery-7" />
              <button className="Shop-gram-overlay"><i className="fa-solid fa-bag-shopping"></i></button>
            </div>
            <div className="Shop-gram-img">
              <img src="/imgs/gallery-3.jpg" alt="img-gallery-3" />
              <button className="Shop-gram-overlay"><i className="fa-solid fa-bag-shopping"></i></button>
            </div>
            <div className="Shop-gram-img">
              <img src="/imgs/gallery-5.jpg" alt="img-gallery-7" />
              <button className="Shop-gram-overlay"><i className="fa-solid fa-bag-shopping"></i></button>
            </div>
            <div className="Shop-gram-img">
              <img src="/imgs/gallery-8.jpg" alt="img-gallery-7" />
              <button className="Shop-gram-overlay"><i className="fa-solid fa-bag-shopping"></i></button>
            </div>
            <div className="Shop-gram-img">
              <img src="/imgs/gallery-6.jpg" alt="img-gallery-7" />
              <button className="Shop-gram-overlay"><i className="fa-solid fa-bag-shopping"></i></button>
            </div>
          </div>
        </div>
      </section>

      <section className="Support-section">
        <div className="Support-content">
          <div className="Support-cart">
            <div className="Support-icon"><i className="fa-solid fa-box"></i></div>
            <div className="Support-text">
              <h3>Free Shipping</h3>
              <p>Free shipping over order $120</p>
            </div>
          </div>
          <div className="Support-cart">
            <div className="Support-icon"><i className="fa-solid fa-credit-card"></i></div>
            <div className="Support-text">
              <h3>Flexible Payment</h3>
              <p>Pay with Multiple Credit Cards</p>
            </div>
          </div>
          <div className="Support-cart">
            <div className="Support-icon"><i className="fa-solid fa-left-long"></i></div>
            <div className="Support-text">
              <h3>14 Day Returns</h3>
              <p>Within 30 days for an exchange</p>
            </div>
          </div>
          <div className="Support-cart">
            <div className="Support-icon"><i className="fa-solid fa-headset"></i></div>
            <div className="Support-text">
              <h3>Premium Support</h3>
              <p>Outstanding premium support</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

