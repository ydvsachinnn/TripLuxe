/* ==========================================================================
   WanderLuxe - CSE-326 Master Application Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. Data Store (Holiday Packages, Meals, Services, Reviews)
    // ----------------------------------------------------------------------
    const packagesData = [
        {
            id: 'pkg-1',
            title: 'Tropical Bali Paradise & Private Pool Villa',
            category: 'beach',
            location: 'Ubud & Seminyak, Indonesia',
            duration: '6 Days / 5 Nights',
            rating: 4.9,
            reviewsCount: 128,
            priceINR: 45000,
            image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
            badge: 'Best Seller',
            desc: 'Luxury stay in Ubud valley villa, private speedboat to Nusa Penida, floating breakfast, and traditional Balinese spa therapy.',
            itinerary: [
                'Day 1: Airport VIP Pickup & Check-in at Ubud Luxury Villa',
                'Day 2: Sacred Monkey Forest & Tegallalang Rice Terraces',
                'Day 3: Private Speedboat Island Tour to Nusa Penida (Kelingking Beach)',
                'Day 4: Mount Batur Sunrise Jeep Tour & Natural Hot Springs',
                'Day 5: Sunset Dinner Cruise at Seminyak Beach',
                'Day 6: Souvenir Shopping & Departure'
            ]
        },
        {
            id: 'pkg-2',
            title: 'Swiss Alps & Scenic Glacier Express',
            category: 'mountain',
            location: 'Zermatt & Interlaken, Switzerland',
            duration: '7 Days / 6 Nights',
            rating: 5.0,
            reviewsCount: 94,
            priceINR: 125000,
            image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
            badge: 'Luxury Alpine',
            desc: 'Panoramic Glacier Express train pass, Matterhorn cable car ride, five-star chalet accommodation with fondue dining.',
            itinerary: [
                'Day 1: Arrival in Zurich, Transfer to Interlaken Chalet',
                'Day 2: Jungfraujoch - Top of Europe Mountain Excursion',
                'Day 3: Scenic Train Ride on Glacier Express to Zermatt',
                'Day 4: Matterhorn Glacier Paradise Cable Car Experience',
                'Day 5: Lake Geneva Cruise & Swiss Cheese Fondue Workshop',
                'Day 6: Lucerne Chapel Bridge & Lake Tour',
                'Day 7: Departure from Zurich Airport'
            ]
        },
        {
            id: 'pkg-3',
            title: 'Kyoto Cherry Blossom & Samurai Heritage',
            category: 'cultural',
            location: 'Kyoto & Tokyo, Japan',
            duration: '8 Days / 7 Nights',
            rating: 4.8,
            reviewsCount: 110,
            priceINR: 98000,
            image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
            badge: 'Cultural Highlight',
            desc: 'Stay at traditional Ryokan with Onsen hot springs, Shinkansen bullet train rides, tea ceremony, and Arashiyama Bamboo Grove.',
            itinerary: [
                'Day 1: Tokyo Arrival & Shinjuku Nightscape Tour',
                'Day 2: Senso-ji Temple & Shibuya Sky Observation Deck',
                'Day 3: Shinkansen Bullet Train to Kyoto & Fushimi Inari Shrine',
                'Day 4: Traditional Japanese Tea Ceremony & Kimono Dressing',
                'Day 5: Arashiyama Bamboo Forest & Golden Pavilion',
                'Day 6: Nara Deer Park & Todaiji Temple',
                'Day 7: Kaiseki Gourmet Dinner in Gion District',
                'Day 8: Tokyo Return & Departure'
            ]
        },
        {
            id: 'pkg-4',
            title: 'Overwater Luxury Bungalow Escapade',
            category: 'honeymoon',
            location: 'Malé, Maldives',
            duration: '5 Days / 4 Nights',
            rating: 4.95,
            reviewsCount: 205,
            priceINR: 110000,
            image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
            badge: 'Honeymoon Special',
            desc: 'Seaplane transfer, private all-inclusive water villa, sunset dolphin cruise, and candlelit beachside seafood dinner.',
            itinerary: [
                'Day 1: Scenic Seaplane Flight to Private Resort Island',
                'Day 2: Guided Snorkeling with Sea Turtles & Manta Rays',
                'Day 3: Sunset Dolphin Cruise & Champagne Toast',
                'Day 4: Couples Spa Treatment & Romantic Beachside Candlelight Dinner',
                'Day 5: Water Sports & Departure'
            ]
        },
        {
            id: 'pkg-5',
            title: 'Greek Islands Sunset & Caldera Cruise',
            category: 'beach',
            location: 'Santorini & Mykonos, Greece',
            duration: '6 Days / 5 Nights',
            rating: 4.85,
            reviewsCount: 88,
            priceINR: 85000,
            image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
            badge: 'Trending Now',
            desc: 'Cliffside boutique hotel in Oia, catamaran sunset sailing with Greek barbecue, wine tasting at volcanic vineyards.',
            itinerary: [
                'Day 1: Arrival in Santorini & Oia Cliffside Walk',
                'Day 2: Volcanic Island & Hot Springs Catamaran Cruise',
                'Day 3: Wine Tasting at Santo Wines & Red Beach Visit',
                'Day 4: Ferry to Mykonos & Little Venice Sunset Drinks',
                'Day 5: Delos Island Guided Archaeology Tour',
                'Day 6: Departure from Mykonos'
            ]
        },
        {
            id: 'pkg-6',
            title: 'Himalayan Manali & Solang Adventure',
            category: 'mountain',
            location: 'Himachal Pradesh, India',
            duration: '5 Days / 4 Nights',
            rating: 4.7,
            reviewsCount: 160,
            priceINR: 22000,
            image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
            badge: 'Budget Friendly',
            desc: 'Riverside luxury camping, paragliding in Solang Valley, Atal Tunnel drive, and Old Manali cafe hopping.',
            itinerary: [
                'Day 1: Manali Arrival & Hotel Check-in',
                'Day 2: Solang Valley Adventure (Paragliding & Zorbing)',
                'Day 3: Atal Tunnel Drive & Sissu Waterfalls Exploration',
                'Day 4: Old Manali Cafe Tour & Hadimba Temple',
                'Day 5: Shopping at Mall Road & Departure'
            ]
        }
    ];

    const mealsData = [
        {
            id: 'meal-1',
            title: 'Royal Indian Maharaja Thali',
            diet: 'veg',
            priceINR: 1499,
            calories: '850 kcal',
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=600&q=80',
            desc: 'Paneer Butter Masala, Dal Makhani, Zafrani Pulao, Butter Naan, Gulab Jamun & Masala Chaas.'
        },
        {
            id: 'meal-2',
            title: 'Grilled Salmon & Quinoa Medley',
            diet: 'non-veg',
            priceINR: 2199,
            calories: '620 kcal',
            rating: 4.95,
            image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80',
            desc: 'Atlantic Salmon fillet marinated in lemon herb butter, served with avocado, organic quinoa & asparagus.'
        },
        {
            id: 'meal-3',
            title: 'Tuscan Truffle & Mushroom Pasta',
            diet: 'vegan',
            priceINR: 1899,
            calories: '540 kcal',
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281316?auto=format&fit=crop&w=600&q=80',
            desc: 'Handmade tagliatelle tossed in black truffle oil, wild porcini mushrooms, garlic confit & vegan parmesan.'
        },
        {
            id: 'meal-4',
            title: 'Keto Grilled Tenderloin Steak',
            diet: 'keto',
            priceINR: 2499,
            calories: '750 kcal',
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
            desc: 'Grass-fed beef tenderloin served with garlic herb compound butter, roasted cauliflower mash & grilled greens.'
        }
    ];

    const servicesData = [
        {
            id: 'srv-1',
            title: 'VIP Chauffeur & Airport Transfer',
            icon: 'fa-car-rear',
            priceINR: 2500,
            unit: 'per transfer',
            desc: 'Luxury Mercedes E-Class / BMW 5-Series pickup with complimentary refreshments and flight tracking.'
        },
        {
            id: 'srv-2',
            title: 'Comprehensive Global Travel Insurance',
            icon: 'fa-passport',
            priceINR: 1800,
            unit: 'per traveler',
            desc: 'Full medical coverage, trip cancellation guarantee, lost baggage protection & 24/7 helpline.'
        },
        {
            id: 'srv-3',
            title: 'Private Multilingual Tour Guide',
            icon: 'fa-person-hiking',
            priceINR: 5000,
            unit: 'per day',
            desc: 'Certified local expert guide with deep knowledge of culture, history, and exclusive local spots.'
        }
    ];

    let reviewsData = [
        {
            name: 'Ananya Sharma',
            rating: 5,
            comment: 'The Bali Holiday Package was surreal! The private villa, floating breakfast, and seamless transfers were top notch.',
            date: '2 days ago'
        },
        {
            name: 'Rahul Verma',
            rating: 5,
            comment: 'Pre-ordered the Salmon meal for our flight and destination stay. Michelin-star level quality!',
            date: '1 week ago'
        },
        {
            name: 'Sarah Jenkins',
            rating: 5,
            comment: 'Swiss Alps tour was perfectly planned. The Glacier Express pass saved us so much time!',
            date: '2 weeks ago'
        }
    ];

    // State Variables
    let currentCurrency = 'INR';
    const currencyRates = {
        INR: 1,
        USD: 0.012,
        EUR: 0.011,
        GBP: 0.0095
    };
    const currencySymbols = {
        INR: '₹',
        USD: '$',
        EUR: '€',
        GBP: '£'
    };

    let cart = JSON.parse(localStorage.getItem('wanderluxe_cart')) || [];

    // Helper: Format Money
    function formatMoney(amountINR) {
        const rate = currencyRates[currentCurrency] || 1;
        const symbol = currencySymbols[currentCurrency] || '₹';
        const converted = Math.round(amountINR * rate);
        return `${symbol}${converted.toLocaleString()}`;
    }

    // Toast Notification
    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-info'}"></i>
            <span>${message}</span>
        `;
        container.appendChild(toast);
        setTimeout(() => {
            toast.remove();
        }, 3500);
    }

    // ----------------------------------------------------------------------
    // 2. Render Functions
    // ----------------------------------------------------------------------
    function renderPackages(filter = 'all') {
        const grid = document.getElementById('packages-grid');
        if (!grid) return;

        const filtered = filter === 'all' 
            ? packagesData 
            : packagesData.filter(p => p.category === filter);

        grid.innerHTML = filtered.map(pkg => `
            <div class="card package-card" data-id="${pkg.id}">
                <div class="card-img-wrapper">
                    <img src="${pkg.image}" alt="${pkg.title}" loading="lazy">
                    <span class="card-badge">${pkg.badge}</span>
                    <span class="card-rating"><i class="fa-solid fa-star"></i> ${pkg.rating}</span>
                </div>
                <div class="card-body">
                    <span class="card-location"><i class="fa-solid fa-location-dot"></i> ${pkg.location}</span>
                    <h3 class="card-title">${pkg.title}</h3>
                    <p class="card-desc">${pkg.desc}</p>
                    <div class="card-meta">
                        <span><i class="fa-regular fa-clock"></i> ${pkg.duration}</span>
                        <span><i class="fa-solid fa-user-check"></i> Instant Booking</span>
                    </div>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-val">${formatMoney(pkg.priceINR)}</span>
                            <span class="price-unit">per person</span>
                        </div>
                        <button class="btn btn-primary btn-view-pkg" data-id="${pkg.id}">
                            View Itinerary
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Add Listeners
        document.querySelectorAll('.btn-view-pkg').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const pkgId = e.currentTarget.dataset.id;
                openPackageModal(pkgId);
            });
        });
    }

    function renderMeals(diet = 'all') {
        const grid = document.getElementById('meals-grid');
        if (!grid) return;

        const filtered = diet === 'all'
            ? mealsData
            : mealsData.filter(m => m.diet === diet);

        grid.innerHTML = filtered.map(meal => `
            <div class="card meal-card">
                <div class="card-img-wrapper">
                    <img src="${meal.image}" alt="${meal.title}" loading="lazy">
                    <span class="card-rating"><i class="fa-solid fa-star"></i> ${meal.rating}</span>
                </div>
                <div class="card-body">
                    <span class="diet-pill ${meal.diet}">${meal.diet.toUpperCase()}</span>
                    <h3 class="card-title" style="margin-top: 8px;">${meal.title}</h3>
                    <p class="card-desc">${meal.desc}</p>
                    <div class="card-meta">
                        <span><i class="fa-solid fa-fire"></i> ${meal.calories}</span>
                        <span><i class="fa-solid fa-utensils"></i> Chef Prepared</span>
                    </div>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-val">${formatMoney(meal.priceINR)}</span>
                        </div>
                        <button class="btn btn-outline btn-add-meal" data-id="${meal.id}">
                            <i class="fa-solid fa-cart-plus"></i> Add Meal
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        document.querySelectorAll('.btn-add-meal').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const mealId = e.currentTarget.dataset.id;
                const mealObj = mealsData.find(m => m.id === mealId);
                addToCart({
                    id: mealObj.id,
                    title: mealObj.title,
                    priceINR: mealObj.priceINR,
                    image: mealObj.image,
                    type: 'Meal'
                });
            });
        });
    }

    function renderServices() {
        const grid = document.getElementById('services-grid');
        if (!grid) return;

        grid.innerHTML = servicesData.map(srv => `
            <div class="card service-card">
                <div class="card-body" style="padding-top: 32px;">
                    <div style="font-size: 2.5rem; color: var(--accent); margin-bottom: 16px;">
                        <i class="fa-solid ${srv.icon}"></i>
                    </div>
                    <h3 class="card-title">${srv.title}</h3>
                    <p class="card-desc">${srv.desc}</p>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-val">${formatMoney(srv.priceINR)}</span>
                            <span class="price-unit">${srv.unit}</span>
                        </div>
                        <button class="btn btn-outline btn-add-service" data-id="${srv.id}">
                            <i class="fa-solid fa-plus"></i> Add Service
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        document.querySelectorAll('.btn-add-service').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const srvId = e.currentTarget.dataset.id;
                const srvObj = servicesData.find(s => s.id === srvId);
                addToCart({
                    id: srvObj.id,
                    title: srvObj.title,
                    priceINR: srvObj.priceINR,
                    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=200&q=80',
                    type: 'Service'
                });
            });
        });
    }

    function renderReviews() {
        const grid = document.getElementById('reviews-grid');
        if (!grid) return;

        grid.innerHTML = reviewsData.map(rev => `
            <div class="review-card">
                <div class="review-header">
                    <div class="reviewer-avatar" style="display:flex;align-items:center;justify-content:center;background:var(--primary);color:#fff;font-weight:700;">
                        ${rev.name.charAt(0)}
                    </div>
                    <div class="reviewer-info">
                        <h4>${rev.name}</h4>
                        <div class="reviewer-stars">
                            ${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}
                        </div>
                    </div>
                </div>
                <p class="review-body">"${rev.comment}"</p>
                <small style="color:var(--text-muted);margin-top:12px;display:block;">${rev.date}</small>
            </div>
        `).join('');
    }

    // ----------------------------------------------------------------------
    // 3. Cart & Booking State Management
    // ----------------------------------------------------------------------
    function addToCart(item) {
        cart.push(item);
        localStorage.setItem('wanderluxe_cart', JSON.stringify(cart));
        updateCartUI();
        showToast(`Added "${item.title}" to cart!`);
    }

    function removeFromCart(index) {
        cart.splice(index, 1);
        localStorage.setItem('wanderluxe_cart', JSON.stringify(cart));
        updateCartUI();
        showToast('Item removed from cart', 'info');
    }

    function updateCartUI() {
        const cartCount = document.getElementById('cart-count');
        const cartBody = document.getElementById('cart-body');
        const cartSubtotal = document.getElementById('cart-subtotal');

        if (cartCount) cartCount.textContent = cart.length;

        if (cartBody) {
            if (cart.length === 0) {
                cartBody.innerHTML = `
                    <div style="text-align:center; padding: 48px 0; color: var(--text-muted);">
                        <i class="fa-solid fa-bag-shopping" style="font-size: 3rem; margin-bottom: 16px;"></i>
                        <p>Your cart is empty.</p>
                        <small>Explore packages or gourmet meals to add items.</small>
                    </div>
                `;
            } else {
                cartBody.innerHTML = cart.map((item, idx) => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                        <div class="cart-item-details">
                            <span style="font-size: 0.75rem; text-transform:uppercase; color: var(--accent); font-weight:700;">${item.type}</span>
                            <div class="cart-item-title">${item.title}</div>
                            <div class="cart-item-price">${formatMoney(item.priceINR)}</div>
                        </div>
                        <button class="btn-text btn-remove-item" data-index="${idx}" style="color:#EF4444;">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                `).join('');

                document.querySelectorAll('.btn-remove-item').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const idx = parseInt(e.currentTarget.dataset.index);
                        removeFromCart(idx);
                    });
                });
            }
        }

        if (cartSubtotal) {
            const totalINR = cart.reduce((sum, i) => sum + i.priceINR, 0);
            cartSubtotal.textContent = formatMoney(totalINR);
        }
    }

    // ----------------------------------------------------------------------
    // 4. Modal Details Manager
    // ----------------------------------------------------------------------
    function openPackageModal(pkgId) {
        const pkg = packagesData.find(p => p.id === pkgId);
        if (!pkg) return;

        const modal = document.getElementById('package-modal');
        const content = document.getElementById('modal-content');
        if (!modal || !content) return;

        content.innerHTML = `
            <div style="margin-bottom: 24px;">
                <span class="sub-title">${pkg.badge} • ${pkg.duration}</span>
                <h2 style="font-family: var(--font-heading); font-size: 2rem; margin: 8px 0 16px;">${pkg.title}</h2>
                <div style="display:flex; gap:16px; align-items:center; color: var(--text-muted); font-size: 0.875rem;">
                    <span><i class="fa-solid fa-location-dot"></i> ${pkg.location}</span>
                    <span><i class="fa-solid fa-star text-gold"></i> ${pkg.rating} (${pkg.reviewsCount} reviews)</span>
                </div>
            </div>

            <img src="${pkg.image}" alt="${pkg.title}" style="width:100%; height:300px; object-fit:cover; border-radius: var(--radius-md); margin-bottom: 24px;">

            <div style="margin-bottom: 24px;">
                <h3 style="margin-bottom: 12px;">Detailed Itinerary</h3>
                <div style="display:flex; flex-direction:column; gap:12px;">
                    ${pkg.itinerary.map(item => `
                        <div style="display:flex; gap:12px; align-items:flex-start;">
                            <i class="fa-solid fa-circle-check text-accent" style="margin-top:4px;"></i>
                            <span>${item}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div style="background: var(--bg-alt); padding: 20px; border-radius: var(--radius-md); display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <span style="font-size: 0.875rem; color: var(--text-muted);">Package Price</span>
                    <div style="font-size: 1.75rem; font-weight:800; color: var(--accent);">${formatMoney(pkg.priceINR)} / person</div>
                </div>
                <button class="btn btn-primary" id="modal-book-now-btn">
                    <i class="fa-solid fa-calendar-check"></i> Book This Package
                </button>
            </div>
        `;

        modal.classList.add('active');

        document.getElementById('modal-book-now-btn').addEventListener('click', () => {
            addToCart({
                id: pkg.id,
                title: pkg.title,
                priceINR: pkg.priceINR,
                image: pkg.image,
                type: 'Holiday Package'
            });
            modal.classList.remove('active');
            // Open Cart Drawer
            document.getElementById('cart-sidebar').classList.add('active');
            document.getElementById('cart-overlay').classList.add('active');
        });
    }

    // Close Modal
    const modalCloseBtn = document.getElementById('modal-close-btn');
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            document.getElementById('package-modal').classList.remove('active');
        });
    }

    // ----------------------------------------------------------------------
    // 5. Interactive Cost Estimator Logic
    // ----------------------------------------------------------------------
    function calculateEstimate() {
        const destBase = parseInt(document.getElementById('calc-dest').value) || 0;
        const days = parseInt(document.getElementById('calc-days').value) || 1;
        const guests = parseInt(document.getElementById('calc-guests').value) || 1;
        const mealRate = parseInt(document.getElementById('calc-meal-plan').value) || 0;

        let total = destBase * guests;
        total += (mealRate * days * guests);

        if (document.getElementById('addon-transfer').checked) {
            total += parseInt(document.getElementById('addon-transfer').value);
        }
        if (document.getElementById('addon-insurance').checked) {
            total += parseInt(document.getElementById('addon-insurance').value) * guests;
        }
        if (document.getElementById('addon-guide').checked) {
            total += parseInt(document.getElementById('addon-guide').value) * days;
        }

        const display = document.getElementById('calc-total-display');
        if (display) display.textContent = formatMoney(total);

        return total;
    }

    const calcForm = document.getElementById('calculator-form');
    if (calcForm) {
        calcForm.addEventListener('change', calculateEstimate);
        calcForm.addEventListener('input', calculateEstimate);
        calculateEstimate(); // initial call
    }

    const calcBookBtn = document.getElementById('calc-book-btn');
    if (calcBookBtn) {
        calcBookBtn.addEventListener('click', () => {
            const total = calculateEstimate();
            addToCart({
                id: 'custom-calc-' + Date.now(),
                title: 'Custom Travel & Meal Package Plan',
                priceINR: total,
                image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=200&q=80',
                type: 'Custom Plan'
            });
        });
    }

    // ----------------------------------------------------------------------
    // 6. Currency Switcher Listener
    // ----------------------------------------------------------------------
    const currencySelect = document.getElementById('currency-select');
    if (currencySelect) {
        currencySelect.addEventListener('change', (e) => {
            currentCurrency = e.target.value;
            renderPackages();
            renderMeals();
            renderServices();
            updateCartUI();
            calculateEstimate();
            showToast(`Currency changed to ${currentCurrency}`, 'info');
        });
    }

    // ----------------------------------------------------------------------
    // 7. Filter Buttons Listener
    // ----------------------------------------------------------------------
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            const filter = e.currentTarget.dataset.filter;
            renderPackages(filter);
        });
    });

    document.querySelectorAll('.meal-filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.meal-filter-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            const diet = e.currentTarget.dataset.diet;
            renderMeals(diet);
        });
    });

    // ----------------------------------------------------------------------
    // 8. Review Form Submission
    // ----------------------------------------------------------------------
    const addReviewForm = document.getElementById('add-review-form');
    if (addReviewForm) {
        addReviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('rev-name').value;
            const rating = parseInt(document.getElementById('rev-rating').value);
            const comment = document.getElementById('rev-comment').value;

            reviewsData.unshift({
                name,
                rating,
                comment,
                date: 'Just now'
            });

            renderReviews();
            addReviewForm.reset();
            showToast('Thank you! Your review has been published.');
        });
    }

    // ----------------------------------------------------------------------
    // 9. AI Chatbot Assistant Logic
    // ----------------------------------------------------------------------
    const chatBtn = document.getElementById('chat-widget-btn');
    const chatDrawer = document.getElementById('chat-drawer');
    const chatClose = document.getElementById('chat-close-btn');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    if (chatBtn && chatDrawer) {
        chatBtn.addEventListener('click', () => chatDrawer.classList.toggle('active'));
        if (chatClose) chatClose.addEventListener('click', () => chatDrawer.classList.remove('active'));
    }

    if (chatForm) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const userMsg = chatInput.value.trim();
            if (!userMsg) return;

            // Append User Message
            const uDiv = document.createElement('div');
            uDiv.className = 'chat-msg user';
            uDiv.textContent = userMsg;
            chatMessages.appendChild(uDiv);
            chatInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Generate Bot Response
            setTimeout(() => {
                const bDiv = document.createElement('div');
                bDiv.className = 'chat-msg bot';
                
                const lower = userMsg.toLowerCase();
                if (lower.includes('bali') || lower.includes('beach')) {
                    bDiv.textContent = '🌴 Our Bali Paradise Package is currently our top recommendation! It includes a luxury pool villa in Ubud and speedboats to Nusa Penida.';
                } else if (lower.includes('swiss') || lower.includes('snow') || lower.includes('mountain')) {
                    bDiv.textContent = '🏔️ The Swiss Alps package offers Glacier Express passes and Matterhorn cable car tickets. Perfect for mountain lovers!';
                } else if (lower.includes('meal') || lower.includes('food') || lower.includes('veg')) {
                    bDiv.textContent = '🍽️ We offer gourmet Indian Maharaja Thalis, Grilled Salmon, and Vegan Pasta pre-order options. Check out our Culinary section!';
                } else if (lower.includes('price') || lower.includes('discount') || lower.includes('cost')) {
                    bDiv.textContent = '💡 You can use our real-time Trip Estimator on this page to calculate an exact package quote in USD, INR, EUR, or GBP!';
                } else {
                    bDiv.textContent = `🤖 Thanks for your question about "${userMsg}". Our concierge team can help customize any itinerary for you! You can also check our Holiday Packages section above.`;
                }

                chatMessages.appendChild(bDiv);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 600);
        });
    }

    // ----------------------------------------------------------------------
    // 10. Drawer & Nav UI Handlers
    // ----------------------------------------------------------------------
    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');

    if (openCartBtn && cartSidebar && cartOverlay) {
        openCartBtn.addEventListener('click', () => {
            cartSidebar.classList.add('active');
            cartOverlay.classList.add('active');
        });
    }

    if (closeCartBtn && cartSidebar && cartOverlay) {
        closeCartBtn.addEventListener('click', () => {
            cartSidebar.classList.remove('active');
            cartOverlay.classList.remove('active');
        });
        cartOverlay.addEventListener('click', () => {
            cartSidebar.classList.remove('active');
            cartOverlay.classList.remove('active');
        });
    }

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Your cart is empty!', 'info');
                return;
            }
            alert(`🎉 Booking Order Confirmed!\n\nThank you for choosing WanderLuxe. An email itinerary confirmation has been sent for your ${cart.length} item(s).`);
            cart = [];
            localStorage.removeItem('wanderluxe_cart');
            updateCartUI();
            cartSidebar.classList.remove('active');
            cartOverlay.classList.remove('active');
        });
    }

    const clearCartBtn = document.getElementById('clear-cart-btn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            cart = [];
            localStorage.removeItem('wanderluxe_cart');
            updateCartUI();
            showToast('Cart cleared', 'info');
        });
    }

    // Mobile Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Initial Render
    renderPackages();
    renderMeals();
    renderServices();
    renderReviews();
    updateCartUI();
});
