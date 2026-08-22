/* ==========================================================================
   TripLuxe - On-Train Food Order Engine & Hotel & Train Super App
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. Toast Helper
    // ----------------------------------------------------------------------
    window.showToast = function(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-info'}"></i>
            <span>${message}</span>
        `;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 3500);
    };

    // ----------------------------------------------------------------------
    // 2. Auth Sync
    // ----------------------------------------------------------------------
    function syncAuthUI() {
        const authSlot = document.getElementById('user-auth-slot');
        if (!authSlot) return;

        if (store.user) {
            authSlot.innerHTML = `
                <div style="display:flex; align-items:center; gap:12px;">
                    <span style="font-weight:600; color:#fff;">${store.user.fullName}</span>
                    <button class="btn-text" id="logout-btn" style="color:#FF85A1;"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>
                </div>
            `;
            const logoutBtn = document.getElementById('logout-btn');
            if (logoutBtn) logoutBtn.addEventListener('click', () => store.logout());
        } else {
            authSlot.innerHTML = `
                <a href="login.html" class="btn-text" style="color:#fff;"><i class="fa-solid fa-right-to-bracket"></i> Login / Register</a>
            `;
        }
    }

    // ----------------------------------------------------------------------
    // 3. On-Train Food Order Engine Logic
    // ----------------------------------------------------------------------
    async function loadFoodMenu() {
        const grid = document.getElementById('food-menu-grid');
        if (!grid) return;

        try {
            const res = await APIClient.request('/food/menu');
            const items = res.data || [];

            grid.innerHTML = items.map(item => `
                <div class="card">
                    <div class="card-img-wrapper">
                        <img src="${item.image}" alt="${item.name}">
                        <span class="card-badge" style="background:${item.diet === 'VEG' || item.diet === 'JAIN' ? '#10B981' : '#EF4444'};">
                            ${item.diet === 'VEG' ? '🟢 VEG' : item.diet === 'JAIN' ? '🟢 JAIN SATVIK' : '🔴 NON-VEG'}
                        </span>
                        <span class="card-rating"><i class="fa-solid fa-star"></i> ${item.rating}</span>
                    </div>
                    <div class="card-body">
                        <span class="card-location"><i class="fa-solid fa-clock"></i> Prep: ${item.prepTime}</span>
                        <h3 class="card-title">${item.name}</h3>
                        <p class="card-desc">${item.description}</p>
                        <div class="card-footer">
                            <div class="card-price">
                                <span class="price-val">${store.formatPrice(item.priceINR)}</span>
                                <span class="price-unit">per meal</span>
                            </div>
                            <button class="btn btn-primary btn-order-food" data-name="${item.name}" data-price="${item.priceINR}">
                                <i class="fa-solid fa-utensils"></i> Order to Seat
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');

            // Attach Order Handler
            document.querySelectorAll('.btn-order-food').forEach(b => {
                b.addEventListener('click', (e) => {
                    const ds = e.currentTarget.dataset;
                    document.getElementById('food-item-name').value = ds.name;
                    document.getElementById('food-item-price').value = ds.price;
                    document.getElementById('food-modal-title').textContent = ds.name;
                    document.getElementById('food-modal-fare').textContent = store.formatPrice(parseInt(ds.price));

                    document.getElementById('food-order-modal').classList.add('active');
                });
            });
        } catch (err) {
            console.error('Error loading food menu:', err);
        }
    }

    // Food Modal Close Handlers
    const foodModalCloseBtn = document.getElementById('food-modal-close-btn');
    if (foodModalCloseBtn) {
        foodModalCloseBtn.addEventListener('click', () => {
            document.getElementById('food-order-modal').classList.remove('active');
        });
    }

    const foodReceiptCloseBtn = document.getElementById('food-receipt-close-btn');
    if (foodReceiptCloseBtn) {
        foodReceiptCloseBtn.addEventListener('click', () => {
            document.getElementById('food-receipt-modal').classList.remove('active');
        });
    }

    // Submit Food Order
    const foodOrderSubmitForm = document.getElementById('food-order-submit-form');
    if (foodOrderSubmitForm) {
        foodOrderSubmitForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const itemName = document.getElementById('food-item-name').value;
            const itemPrice = parseInt(document.getElementById('food-item-price').value);
            const pnr = document.getElementById('food-modal-pnr').value;
            const coachSeat = document.getElementById('food-modal-seat').value;
            const deliveryStation = document.getElementById('food-modal-station').value;
            const passengerName = document.getElementById('food-modal-name').value;

            showToast('Placing On-Train Food Delivery Order...', 'info');

            try {
                const res = await APIClient.request('/food/order', {
                    method: 'POST',
                    body: JSON.stringify({ pnr, coachSeat, deliveryStation, items: itemName, totalAmountINR: itemPrice, passengerName })
                });

                const o = res.order;
                document.getElementById('food-order-modal').classList.remove('active');

                // Render Food Order Receipt Modal
                const receiptBox = document.getElementById('food-receipt-content');
                receiptBox.innerHTML = `
                    <div style="border:2px solid var(--accent); border-radius:var(--radius-md); padding:24px; background:#fff;">
                        <div style="text-align:center; border-bottom:2px solid var(--accent); padding-bottom:12px; margin-bottom:16px;">
                            <div style="font-size:1.4rem; font-weight:800; color:var(--accent);"><i class="fa-solid fa-utensils"></i> ON-TRAIN FOOD ORDER CONFIRMED</div>
                            <div style="font-size:0.85rem; color:var(--text-muted);">IRCTC E-Catering Live Delivery Receipt</div>
                        </div>

                        <div style="background:var(--bg-alt); padding:16px; border-radius:var(--radius-md); margin-bottom:16px; font-size:0.9rem;">
                            <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                                <span><strong>Order ID:</strong> ${o.orderId}</span>
                                <span><strong>PNR:</strong> ${o.pnr}</span>
                            </div>
                            <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                                <span><strong>Meal:</strong> ${o.items}</span>
                                <span><strong>Price:</strong> ${store.formatPrice(o.totalAmountINR)}</span>
                            </div>
                            <div><strong>Delivery Seat:</strong> ${o.coachSeat}</div>
                            <div><strong>Delivery Station:</strong> ${o.deliveryStation}</div>
                        </div>

                        <div style="background:#FEF3C7; border:1px solid #F59E0B; padding:16px; border-radius:var(--radius-md); text-align:center; margin-bottom:16px;">
                            <div style="font-size:0.8rem; font-weight:700; color:#92400E;">SHARE THIS OTP WITH PANTRY DELIVERY BOY UPON ARRIVAL</div>
                            <div style="font-size:2.2rem; font-weight:800; color:#D97706; letter-spacing:4px; margin-top:4px;">OTP: ${o.deliveryOTP}</div>
                        </div>

                        <div style="text-align:center;">
                            <button class="btn btn-primary" onclick="alert('Delivery agent assigned! Track live on train arrival.')">
                                <i class="fa-solid fa-location-arrow"></i> Track Live Station Delivery
                            </button>
                        </div>
                    </div>
                `;

                document.getElementById('food-receipt-modal').classList.add('active');
            } catch (err) {
                showToast('Food order failed: ' + err.message, 'info');
            }
        });
    }

    // ----------------------------------------------------------------------
    // 4. Hotel Search Logic
    // ----------------------------------------------------------------------
    async function loadHotels(state = 'Uttar Pradesh', district = 'Agra') {
        const grid = document.getElementById('hotels-grid');
        if (!grid) return;

        try {
            const res = await APIClient.request(`/hotels?state=${encodeURIComponent(state)}&district=${encodeURIComponent(district)}`);
            const hotels = res.data || [];

            if (hotels.length === 0) {
                grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:36px;"><p>No hotels found in ${district}.</p></div>`;
                return;
            }

            grid.innerHTML = hotels.map(h => `
                <div class="card">
                    <div class="card-img-wrapper">
                        <img src="${h.image}" alt="${h.name}">
                        <span class="card-badge" style="background:var(--accent);">AI Score: ${h.recScore}/100</span>
                    </div>
                    <div class="card-body">
                        <h3 class="card-title">${h.name}</h3>
                        <p class="card-desc">💡 ${h.whyRecommended}</p>
                        <div class="card-footer">
                            <span class="price-val">${store.formatPrice(h.pricePerNightINR)}</span>
                            <button class="btn btn-primary btn-book-hotel" data-name="${h.name}">Book Room</button>
                        </div>
                    </div>
                </div>
            `).join('');
        } catch (e) {}
    }

    // ----------------------------------------------------------------------
    // 5. PNR Status Checker
    // ----------------------------------------------------------------------
    const pnrCheckForm = document.getElementById('pnr-check-form');
    if (pnrCheckForm) {
        pnrCheckForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const pnr = document.getElementById('input-pnr').value;
            try {
                const res = await APIClient.request(`/trains/pnr-status?pnr=${pnr}`);
                const d = res.data;
                const box = document.getElementById('pnr-output-box');
                box.style.display = 'block';
                box.innerHTML = `<strong>PNR: ${d.pnr}</strong> | Train: ${d.trainName} | Status: ${d.currentStatus}`;
            } catch(e) {}
        });
    }

    // Cart UI Helper
    function updateCartUI() {
        const cartCount = document.getElementById('cart-count');
        const cartSubtotal = document.getElementById('cart-subtotal');
        if (cartCount) cartCount.textContent = store.cart.length;
        if (cartSubtotal) {
            const totalINR = store.cart.reduce((sum, i) => sum + i.priceINR, 0);
            cartSubtotal.textContent = store.formatPrice(totalINR);
        }
    }

    // Init
    syncAuthUI();
    loadFoodMenu();
    loadHotels('Uttar Pradesh', 'Agra');
    updateCartUI();
});
