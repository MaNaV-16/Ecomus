import React, { useState } from 'react';
import './Product-detail.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';
import { productsData } from '../data/products';

export default function ProductDetail() {
    const [activeTab, setActiveTab] = useState('Description');

    return (
        <section className='product-detail-section'>
            <div className='breadcrumb-wrapper'>
                <div className='Category-name'>
                    <h3 className='cate-home'><a href="/">Home</a><i class="fa-solid fa-angle-right"></i></h3>
                    <h3 className='cate-Women'><a href="/women">Women</a><i class="fa-solid fa-angle-right"></i></h3>
                    <h3 className='cate-Products'><a href="#">Cotton jersey top</a></h3>
                </div>
                <div className='Category-icons'>
                    <i class="fa-solid fa-angle-left"></i>
                    <i class="fa-solid fa-table-cells-large"></i>
                    <i class="fa-solid fa-angle-right"></i>
                </div>
            </div>
            <section className='main-content'>
                <div className='container'>
                    <div className='content-imgs'>
                        <div className='side-imgs'>
                            <img src='/imgs/hmgoepprod31.jpg'></img>
                            <img src='/imgs/hmgoepprod.jpg'></img>
                            <img src='/imgs/hmgoepprod2.jpg'></img>
                            <img src='/imgs/hmgoepprod3.jpg'></img>
                            <img src='/imgs/hmgoepprod4.jpg'></img>
                            <img src='/imgs/hmgoepprod5.jpg'></img>
                            <img src='/imgs/hmgoepprod6.jpg'></img>
                            <img src='/imgs/hmgoepprod7.jpg'></img>
                            <img src='/imgs/hmgoepprod8.jpg'></img>
                            <img src='/imgs/hmgoepprod9.jpg'></img>
                            <img src='/imgs/hmgoepprod10.jpg'></img>
                            <img src='/imgs/hmgoepprod11.jpg'></img>
                            <img src='/imgs/hmgoepprod12.jpg'></img>
                            <img src='/imgs/hmgoepprod13.jpg'></img>
                            <img src='/imgs/hmgoepprod14.jpg'></img>
                            <img src='/imgs/hmgoepprod15.jpg'></img>
                            <img src='/imgs/hmgoepprod16.jpg'></img>
                            <img src='/imgs/hmgoepprod17.jpg'></img>
                        </div>
                        <div className='pro-det-imgs text-start'>
                            <Swiper
                                modules={[Navigation, EffectFade, Autoplay]}
                                effect="fade"
                                autoplay={{ delay: 3000, disableOnInteraction: false }}
                                navigation
                                className="main-big-img"
                            >
                                <SwiperSlide><img src='/imgs/hmgoepprod31.jpg' alt='Product View 1' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod.jpg' alt='Product View 2' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprodd2.jpg' alt='Product View 3' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod3.jpg' alt='Product View 4' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod4.jpg' alt='Product View 5' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod5.jpg' alt='Product View 6' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod6.jpg' alt='Product View 7' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod7.jpg' alt='Product View 8' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod8.jpg' alt='Product View 9' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod9.jpg' alt='Product View 10' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod10.jpg' alt='Product View 11' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod11.jpg' alt='Product View 12' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod12.jpg' alt='Product View 13' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod13.jpg' alt='Product View 14' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod14.jpg' alt='Product View 15' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod15.jpg' alt='Product View 16' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod16.jpg' alt='Product View 17' /></SwiperSlide>
                                <SwiperSlide><img src='/imgs/hmgoepprod17.jpg' alt='Product View 18' /></SwiperSlide>
                            </Swiper>
                        </div>
                    </div>
                    <div className='pro-details text-start'>
                        <h1 className='pro-title'>Cotton jersey top</h1>
                        <div className='badges-row'>
                            <span className="qv-best-seller-pill">BEST SELLER</span>
                            <span className="qv-active-cart-notice">
                                <i className="fa-solid fa-bolt"></i> Selling fast! 56 people have this in their carts.
                            </span>
                        </div>
                        <div className='price-det'>
                            <span className='new-price'>$10.00</span><span className='old-price'>$30.00</span>
                            <span className='save'>20% OFF</span>
                        </div>
                        <div className='pro-text'>
                            <span className='inbox'>20</span><span className='people'>People are viewing this right now</span>
                        </div>
                        <div className='timer'>
                            <div className='timer-title'>
                                <div className='hover'><i class="fa-regular fa-alarm-clock"></i></div>
                                <h3 className='hurry'>HURRY UP! SALE ENDS IN:</h3>
                            </div>
                            <div className='timer-countdown'>
                                11Days : 14Hours : 58Mins : 03Secs
                            </div>
                        </div>
                        <div className='colors-div'>
                            <div className='color-title'>Color: <span className='color-name'>Beige</span></div>
                            <div className='colors-list'>
                                <div className='color-circle active' style={{ backgroundColor: '#d2b48c' }}></div>
                                <div className='color-circle' style={{ backgroundColor: '#000000' }}></div>
                                <div className='color-circle' style={{ backgroundColor: '#b0c4de' }}></div>
                                <div className='color-circle' style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb' }}></div>
                            </div>
                        </div>
                        <div className='size-div'>
                            <div className='size-title'>Size: <span className='size-name'>XL</span></div>
                            <div className='find-size'>Find your size</div>
                            <div className='size-list'>
                                <div>S</div>
                                <div>M</div>
                                <div>L</div>
                                <div className='active'>XL</div>
                            </div>
                        </div>
                        <div className='quantity-div'>
                            <div className='quantity-title'>Quantity</div>
                            <div className='quantity-list'>
                                <div>-</div>
                                <div>1</div>
                                <div>+</div>
                            </div>
                        </div>
                        <div className='pro-det-btn'>
                            <button className='add-det-btn'>ADD TO CART - $8.00</button>
                            <button className='heart-det-btn'><i class="fa-regular fa-heart"></i></button>
                            <button className='comp-det-btn'><i class="fa-regular fa-balance-scale"></i></button>
                        </div>
                        <div className="pay-det">
                            <button className="pay-det-btn">
                                Buy with PayPal
                            </button>
                            <div className="pay-det-alt-pays-link">More payment options</div>
                        </div>
                        <div className='text-two'>
                            <span className='text-two-icon'><img src="/imgs/compare.svg" alt="" /></span>
                            <span className='text-two-text'>Compare color</span>
                            <span className='qustion'><i class="fa-regular fa-circle-question"></i>Ask a question</span>
                            <span className='delivery-det'><i class="fa-solid fa-truck-fast"></i>Delivey & Return</span>
                            <span className='share'><i class="fa-solid fa-share-nodes"></i>Share</span>
                        </div>
                        <div className='Boxs'>
                            <div className='one'>
                                <i class="fa-solid fa-ship"></i>
                                <h3 className='box-text'>Estimate delivery times: 12-26 days<br />(International), 3-6 days (United
                                    States).</h3>
                            </div>
                            <div className='one'>
                                <i class="fa-solid fa-arrow-rotate-left"></i>
                                <h3 className='box-text'>Return within 30 days of purchase.<br />
                                    Duties & taxes are non-refundable.</h3>
                            </div>

                        </div>
                        <div className='payment'>
                            <div className='payment-title'>
                                <i class="fa-regular fa-circle-check"></i><span className='paymet-title-text'>Guarantee Safe <br />6
                                    Checkout</span>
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
            </section>

            <section className='information-section'>
                <div className='information-container'>
                    <div className='tab-headers'>
                        <h3 className={`info-name ${activeTab === 'Description' ? 'active' : ''}`} onClick={() => setActiveTab('Description')}>Description</h3>
                        <h3 className={`info-name ${activeTab === 'Additional Information' ? 'active' : ''}`} onClick={() => setActiveTab('Additional Information')}>Additional Information</h3>
                        <h3 className={`info-name ${activeTab === 'Review' ? 'active' : ''}`} onClick={() => setActiveTab('Review')}>Review</h3>
                        <h3 className={`info-name ${activeTab === 'Shipping' ? 'active' : ''}`} onClick={() => setActiveTab('Shipping')}>Shipping</h3>
                        <h3 className={`info-name ${activeTab === 'Return Policies' ? 'active' : ''}`} onClick={() => setActiveTab('Return Policies')}>Return Policies</h3>
                    </div>

                    <div className='tab-content'>
                        {activeTab === 'Description' && (
                            <div className='custom-tab-pane'>
                                <div className='Description'>
                                    <h3 className='info-name' style={{ display: 'none' }}>Description</h3>
                                    <div className='Dis-text'>Button-up shirt sleeves and a relaxed silhouette. It's tailored with drapey, crinkle-texture fabric that's made from LENZING™ ECOVEROT Viscose - responsibly sourced wood-based fibres
                                        produced through a process that reduces impact on forests, biodiversity and water supply.</div>
                                </div>
                                <div className='more-info'>
                                    <div className='info-left'>
                                        <ul className='Features'>
                                            <div className='list-title'>Features</div>
                                            <li className='fea-info'>Front button placket</li>
                                            <li className='fea-info'>Adjustable sleeve tabs</li>
                                            <li className='fea-info'>Babaton embroidered crest at placket and hem</li>
                                        </ul>
                                        <ul className='Features mt-4'>
                                            <div className='list-title'>Materials Care</div>
                                            <li className='fea-info'>Content: 100% LENZING™ ECOVERO™ Viscose</li>
                                            <li className='fea-info'>Care: Hand wash</li>
                                            <li className='fea-info'>Imported</li>
                                        </ul>
                                        <div style={{ display: 'none' }}>
                                            <ul className='Features'>Material Care
                                                <li className='fea-info'>Content: 100% LENZING™ ECOVERO™ Viscose</li>
                                                <li className='fea-info'>Care: Hand wash</li>
                                                <li className='fea-info'>Imported</li>
                                            </ul>
                                            <h3 className='info-name'>Description</h3>
                                            <h3 className='info-name'>Additional Information</h3>
                                            <h3 className='info-name'>Reviews</h3>
                                            <h3 className='info-name'>Shipping</h3>
                                            <h3 className='info-name'>Return Policies</h3>
                                        </div>
                                    </div>
                                    <div className='info-right'>
                                        <ul className='Features'>
                                            <div className='list-title'>Materials Care</div>
                                            <li className='fea-info'><i className="fa-solid fa-water"></i> Machine wash max. 30°C. Short spin.</li>
                                            <li className='fea-info'><i className="fa-solid fa-temperature-arrow-up"></i> Iron maximum 110°C.</li>
                                            <li className='fea-info'><i className="fa-solid fa-ban"></i> Do not bleach/bleach.</li>
                                            <li className='fea-info'><i className="fa-solid fa-xmark"></i> Do not dry clean.</li>
                                            <li className='fea-info'><i className="fa-solid fa-wind"></i> Tumble dry, medium heat.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Additional Information' && (
                            <div className='custom-tab-pane'>
                                <table className='info-table'>
                                    <tbody>
                                        <tr>
                                            <td className='info-label'>Color</td>
                                            <td className='info-val'>White, Pink, Black</td>
                                        </tr>
                                        <tr>
                                            <td className='info-label'>Size</td>
                                            <td className='info-val'>S, M, L, XL</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {activeTab === 'Review' && (
                            <div className='custom-tab-pane'>
                                <div className='reviews-header'>
                                    <div className='rating-score'>
                                        <h2>4.8</h2>
                                        <div className='stars'>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                        </div>
                                        <div className='ratings-count'>(168 Ratings)</div>
                                    </div>
                                    <div className='rating-bars'>
                                        <div className='star-bar-row'><span className='star-num'>5 <i className="fa-solid fa-star"></i></span><div className='bar-bg'><div className='bar-fill' style={{width: '80%'}}></div></div><span className='star-count'>59</span></div>
                                        <div className='star-bar-row'><span className='star-num'>4 <i className="fa-solid fa-star"></i></span><div className='bar-bg'><div className='bar-fill' style={{width: '50%'}}></div></div><span className='star-count'>46</span></div>
                                        <div className='star-bar-row'><span className='star-num'>3 <i className="fa-solid fa-star"></i></span><div className='bar-bg'><div className='bar-fill' style={{width: '0%'}}></div></div><span className='star-count'>0</span></div>
                                        <div className='star-bar-row'><span className='star-num'>2 <i className="fa-solid fa-star"></i></span><div className='bar-bg'><div className='bar-fill' style={{width: '0%'}}></div></div><span className='star-count'>0</span></div>
                                        <div className='star-bar-row'><span className='star-num'>1 <i className="fa-solid fa-star"></i></span><div className='bar-bg'><div className='bar-fill' style={{width: '0%'}}></div></div><span className='star-count'>0</span></div>
                                    </div>
                                    <div className='write-review'>
                                        <button className='btn-write-review'>Write a review</button>
                                    </div>
                                </div>
                                <div className='comments-section'>
                                    <div className='comments-top'>
                                        <h3>03 Comments</h3>
                                        <div className='sort-by'>
                                            Sort by: 
                                            <select>
                                                <option>Most Recent</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className='comment'>
                                        <div className='comment-avatar-wrapper'>
                                            <div className='avatar-placeholder'></div>
                                        </div>
                                        <div className='comment-content'>
                                            <h4>Superb quality apparel that exceeds expectations</h4>
                                            <span className='comment-date'>1 days ago</span>
                                            <p>Great theme - we were looking for a theme with lots of built in features and flexibility and this was perfect. We expected to need to employ a developer to add a few finishing touches. But we actually managed to do everything ourselves. We did have one small query and the support given was swift and helpful.</p>
                                            
                                            <div className='reply'>
                                                <div className='comment-avatar-wrapper'>
                                                    <div className='avatar-placeholder'></div>
                                                </div>
                                                <div className='comment-content'>
                                                    <h4>Reply from Modave</h4>
                                                    <span className='comment-date'>1 days ago</span>
                                                    <p>We love to hear it! Part of what we love most about Modave is how much it empowers store owners like yourself to build a beautiful website without having to hire a developer :)</p>
                                                    <p>Thank you for this fantastic review!</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='comment'>
                                        <div className='comment-avatar-wrapper'>
                                            <div className='avatar-placeholder'></div>
                                        </div>
                                        <div className='comment-content'>
                                            <h4>Superb quality apparel that exceeds expectations</h4>
                                            <span className='comment-date'>1 days ago</span>
                                            <p>Great theme - we were looking for a theme with lots of built in features and flexibility and this was perfect. We expected to need to employ a developer to add a few finishing touches. But we actually managed to do everything ourselves. We did have one small query and the support given was swift and helpful.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Shipping' && (
                            <div className='custom-tab-pane'>
                                <h3 className='policy-title'>The Company Private Limited Policy</h3>
                                <p className='policy-text'>The Company Private Limited and each of their respective subsidiary, parent and affiliated companies is deemed to operate this Website ("we" or "us") recognizes that you care how information about you is used and shared. We have created this Privacy Policy to inform you what information we collect on the Website, how we use your information and the choices you have about the way your information is collected and used. Please read this Privacy Policy carefully. Your use of the Website indicates that you have read and accepted our privacy practices, as outlined in this Privacy Policy.</p>
                                <p className='policy-text'>Please be advised that the practices described in this Privacy Policy apply to information gathered by us or our subsidiaries, affiliates or agents: (i) through this Website, (ii) where applicable, through our Customer Service Department in connection with this Website, (iii) through information provided to us in our free standing retail stores, and (iv) through information provided to us in conjunction with marketing promotions and sweepstakes.</p>
                                <p className='policy-text'>We are not responsible for the content or privacy practices on any websites.</p>
                                <p className='policy-text'>We reserve the right, in our sole discretion, to modify, update, add to, discontinue, remove or otherwise change any portion of this Privacy Policy, in whole or in part, at any time. When we amend this Privacy Policy, we will revise the "last updated" date located at the top of this Privacy Policy.</p>
                                <p className='policy-text'>If you provide information to us or access or use the Website in any way after this Privacy Policy has been changed, you will be deemed to have unconditionally consented and agreed to such changes. The most current version of this Privacy Policy will be available on the Website and will supersede all previous versions of this Privacy Policy.</p>
                                <p className='policy-text'>If you have any questions regarding this Privacy Policy, you should contact our Customer Service Department by email at marketing@company.com</p>
                            </div>
                        )}

                        {activeTab === 'Return Policies' && (
                            <div className='custom-tab-pane text-center pt-4 pb-4'>
                                <div className='wash-icons-large'>
                                    <i className="fa-solid fa-water"></i>
                                    <i className="fa-solid fa-temperature-arrow-up"></i>
                                    <i className="fa-solid fa-ban"></i>
                                    <i className="fa-solid fa-xmark"></i>
                                    <i className="fa-solid fa-wind"></i>
                                </div>
                                <p className='return-policy-text'>LT01: 70% wool, 15% polyester, 10% polyamide, 5% acrylic 900 Grms/mt</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <section className='people-also-bought'>
                <div className='people-container'>
                    <h2 className='people-title'>People Also Bought</h2>
                    <div className='people-swiper-wrapper'>
                        <Swiper
                            modules={[Navigation]}
                            navigation={{
                                prevEl: '.people-prev',
                                nextEl: '.people-next',
                            }}
                            slidesPerView={4}
                            spaceBetween={30}
                            breakpoints={{
                                320: { slidesPerView: 1 },
                                640: { slidesPerView: 2 },
                                768: { slidesPerView: 3 },
                                1024: { slidesPerView: 4 },
                            }}
                            className="people-swiper"
                        >
                            {productsData.slice(0, 6).map((product) => (
                                <SwiperSlide key={product.id}>
                                    <div className="product-card">
                                        <div className="product-imgs">
                                            <img src={product.img} alt={product.name} />
                                            {product.discount && (
                                                <span className="product-discount">{product.discount}</span>
                                            )}
                                            {product.id === 2 && (
                                                <div className="product-timer">
                                                    11d : 15h : 16m : 23s
                                                </div>
                                            )}
                                            <div className="product-icons">
                                                <i className="fa-solid fa-bag-shopping" style={{ cursor: 'pointer' }}>
                                                    <span className="notes">Quick add</span>
                                                </i>
                                                <i className="fa-regular fa-heart" style={{ cursor: 'pointer' }}>
                                                    <span className="notes">Add to Wishlist</span>
                                                </i>
                                                <i className="fa-solid fa-code-compare" style={{ cursor: 'pointer' }}>
                                                    <span className="notes">Add to Compare</span>
                                                </i>
                                                <i className="fa-regular fa-eye" style={{ cursor: 'pointer' }}>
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
                                        <div className="product-price">{product.id === 2 ? `From ${product.price}` : product.price}</div>
                                        {product.colors && product.colors.length > 0 && (
                                            <div className="product-color-swatches">
                                                {product.colors.map((col, idx) => (
                                                    <div key={idx} className={`swatch ${idx === 0 ? 'active' : ''}`} style={{ backgroundColor: col === 'white' ? '#fff' : col }}></div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <button className="people-nav-btn people-prev"><i className="fa-solid fa-chevron-left"></i></button>
                        <button className="people-nav-btn people-next"><i className="fa-solid fa-chevron-right"></i></button>
                    </div>
                </div>
            </section>

            <section className='people-also-bought'>
                <div className='people-container'>
                    <h2 className='people-title'>Recently Viewed</h2>
                    <div className='people-swiper-wrapper'>
                        <Swiper
                            modules={[Navigation]}
                            navigation={{
                                prevEl: '.recent-prev',
                                nextEl: '.recent-next',
                            }}
                            slidesPerView={4}
                            spaceBetween={30}
                            breakpoints={{
                                320: { slidesPerView: 1 },
                                640: { slidesPerView: 2 },
                                768: { slidesPerView: 3 },
                                1024: { slidesPerView: 4 },
                            }}
                            className="people-swiper"
                        >
                            {productsData.slice(-6).map((product) => (
                                <SwiperSlide key={`recent-${product.id}`}>
                                    <div className="product-card">
                                        <div className="product-imgs">
                                            <img src={product.img} alt={product.name} />
                                            {product.discount && (
                                                <span className="product-discount">{product.discount}</span>
                                            )}
                                            {product.id === 2 && (
                                                <div className="product-timer">
                                                    11d : 15h : 16m : 23s
                                                </div>
                                            )}
                                            <div className="product-icons">
                                                <i className="fa-solid fa-bag-shopping" style={{ cursor: 'pointer' }}>
                                                    <span className="notes">Quick add</span>
                                                </i>
                                                <i className="fa-regular fa-heart" style={{ cursor: 'pointer' }}>
                                                    <span className="notes">Add to Wishlist</span>
                                                </i>
                                                <i className="fa-solid fa-code-compare" style={{ cursor: 'pointer' }}>
                                                    <span className="notes">Add to Compare</span>
                                                </i>
                                                <i className="fa-regular fa-eye" style={{ cursor: 'pointer' }}>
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
                                        <div className="product-price">{product.id === 2 ? `From ${product.price}` : product.price}</div>
                                        {product.colors && product.colors.length > 0 && (
                                            <div className="product-color-swatches">
                                                {product.colors.map((col, idx) => (
                                                    <div key={idx} className={`swatch ${idx === 0 ? 'active' : ''}`} style={{ backgroundColor: col === 'white' ? '#fff' : col }}></div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <button className="people-nav-btn recent-prev"><i className="fa-solid fa-chevron-left"></i></button>
                        <button className="people-nav-btn recent-next"><i className="fa-solid fa-chevron-right"></i></button>
                    </div>
                </div>
            </section>
        </section>

    );
}