AOS.init({ duration: 800, once: true });

const foodItems = [
    { id: 1, name: "Zinger Cheese Burger", category: "Burger", price: 450, rating: 5, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600", popular: true },
    { id: 2, name: "Jumbo Zinger Cheese", category: "Burger", price: 650, rating: 5, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600", popular: true },
    { id: 10, name: "Crispy Breast Broast", category: "Broast", price: 420, rating: 5, img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600", popular: true },
    { id: 20, name: "Malai Boti (12 Pcs)", category: "BBQ", price: 850, rating: 5, img: "https://images.unsplash.com/photo-1603894527026-113f7ee18434?q=80&w=600", popular: true },
    { id: 30, name: "White Chicken Karahi", category: "Karahi", price: 1800, rating: 5, img: "https://images.unsplash.com/photo-1626777553732-48993aba2d7c?q=80&w=600", popular: true },
    { id: 40, name: "Shapatar Roll", category: "Rolls", price: 450, rating: 5, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600", popular: true },
    { id: 60, name: "Creamy Tikka Pizza", category: "Pizza", price: 1250, rating: 5, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600", popular: true },
    { id: 3, name: "Beef Cheese Burger", category: "Burger", price: 550, rating: 4, img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600", popular: false }
];

let cart = [];

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));

    document.getElementById(pageId + '-page').classList.add('active');
    document.getElementById('link-' + pageId).classList.add('active');

    // Close mobile menu if open
    const mobileNav = document.getElementById('mobile-nav');
    if (mobileNav.classList.contains('active')) {
        mobileNav.classList.remove('active');
    }

    window.scrollTo(0, 0);

    if (pageId === 'home') renderPopular();
    if (pageId === 'menu') filterMenu('all', document.querySelector('.filter-btn'));
}

function createFoodCard(item) {
    return `
        <div class="food-card" data-aos="fade-up">
            ${item.popular ? '<span class="badge-sale">HOT SELLING</span>' : ''}
            <img src="${item.img}" class="food-img" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600'">
            <div class="food-info">
                <div class="rating">${'<i class="fas fa-star"></i>'.repeat(item.rating)}</div>
                <span class="category-name">${item.category}</span>
                <h3 style="margin: 5px 0 15px; font-size:1.1rem; height:45px; overflow:hidden;">${item.name}</h3>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:800; font-size:1.1rem; color:var(--primary);">Rs. ${item.price}</span>
                    <button onclick="addToCart(${item.id})" class="btn btn-primary" style="padding: 8px 12px; font-size:0.75rem;">ADD TO CART</button>
                </div>
            </div>
        </div>
    `;
}

function renderPopular() {
    const container = document.getElementById('popular-container');
    if (!container) return;
    container.innerHTML = foodItems.filter(i => i.popular).map(i => createFoodCard(i)).join('');
}

function filterMenu(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const container = document.getElementById('full-menu-container');
    const filtered = cat === 'all' ? foodItems : foodItems.filter(i => i.category === cat);

    if (filtered.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding:50px;">More items coming soon in ${cat}!</p>`;
    } else {
        container.innerHTML = filtered.map(i => createFoodCard(i)).join('');
    }
}

function addToCart(id) {
    const item = foodItems.find(i => i.id === id);
    const exists = cart.find(i => i.id === id);
    if (exists) exists.qty++;
    else cart.push({ ...item, qty: 1 });
    updateCartUI();
}

function updateCartUI() {
    const count = cart.reduce((acc, curr) => acc + curr.qty, 0);
    const total = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);

    document.getElementById('cart-badge').innerText = count;
    document.getElementById('cart-total').innerText = total.toLocaleString();

    const list = document.getElementById('cart-items-list');
    list.innerHTML = cart.map(i => `
        <div style="display:flex; gap:12px; margin-bottom:15px; align-items:center; background:rgba(255,255,255,0.05); padding:10px; border-radius:10px;">
            <div style="flex:1;">
                <h4 style="font-size:0.85rem;">${i.name}</h4>
                <p style="color:var(--primary); font-size:0.8rem; font-weight:700;">${i.qty} x Rs. ${i.price}</p>
            </div>
            <i class="fas fa-trash" onclick="removeFromCart(${i.id})" style="color:#666; cursor:pointer; font-size:0.8rem;"></i>
        </div>
    `).join('');
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar.style.right === '0px') {
        sidebar.style.right = '-100%';
        overlay.style.display = 'none';
    } else {
        sidebar.style.right = '0px';
        overlay.style.display = 'block';
    }
}

function openCheckout() {
    if (cart.length === 0) return;
    toggleCart();
    document.getElementById('checkout-modal').style.display = 'flex';
    document.getElementById('form-items').value = cart.map(i => `${i.name} [x${i.qty}]`).join(', ');
    document.getElementById('form-total').value = "Rs. " + document.getElementById('cart-total').innerText;
}

function closeCheckout() {
    document.getElementById('checkout-modal').style.display = 'none';
}

// Logic for smooth submission and confirmation
async function confirmAndSubmit() {
    const form = document.getElementById('orderForm');
    const statusMsg = document.getElementById('order-status-msg');
    const btn = document.getElementById('submitOrderBtn');
    const backBtn = document.getElementById('backBtn');

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // UI feedback
    btn.innerText = "Submitting...";
    btn.disabled = true;
    backBtn.style.display = 'none';
    statusMsg.innerText = "Please wait, sending your order...";
    statusMsg.style.color = "var(--secondary)";

    const formData = new FormData(form);

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            // Hide checkout and show success overlay
            document.getElementById('checkout-modal').style.display = 'none';
            document.getElementById('success-overlay').style.display = 'flex';
            cart = [];
            updateCartUI();
        } else {
            throw new Error('Submission failed');
        }
    } catch (error) {
        statusMsg.innerText = "Oops! Something went wrong. Please try again.";
        statusMsg.style.color = "var(--primary)";
        btn.innerText = "SUBMIT ORDER";
        btn.disabled = false;
        backBtn.style.display = 'block';
    }
}

function toggleMobileMenu() {
    document.getElementById('mobile-nav').classList.toggle('active');
}

renderPopular();
