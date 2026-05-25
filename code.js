// ===================== CART =====================
let cart = {};

function addToCart(name, price, event) {
    event.stopPropagation();
    if (cart[name]) {
        cart[name].qty++;
    } else {
        cart[name] = { price, qty: 1 };
    }
    updateCartUI();
    showToast(`✅ ${name} додано в кошик!`);
}

function removeFromCart(name) {
    delete cart[name];
    updateCartUI();
    renderCartItems();
}

function changeQty(name, delta) {
    if (!cart[name]) return;
    cart[name].qty += delta;
    if (cart[name].qty <= 0) {
        delete cart[name];
    }
    updateCartUI();
    renderCartItems();
}

function updateCartUI() {
    const total = Object.values(cart).reduce((s, i) => s + i.price * i.qty, 0);
    const count = Object.values(cart).reduce((s, i) => s + i.qty, 0);

    document.getElementById('cart-total').textContent = total + ' грн';
    const badge = document.getElementById('cart-count');
    if (count > 0) {
        badge.style.display = 'inline-block';
        badge.textContent = count;
    } else {
        badge.style.display = 'none';
    }
}

function renderCartItems() {
    const container = document.getElementById('cart-items');
    const keys = Object.keys(cart);

    if (keys.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <i class="fa-regular fa-face-sad-tear" style="font-size:2.5rem; color:#bbb;"></i>
                <p>Кошик порожній</p>
            </div>`;
        return;
    }

    container.innerHTML = keys.map(name => `
        <div class="cart-item">
            <span class="cart-item-name">${name}</span>
            <div class="cart-item-qty">
                <button class="qty-btn" onclick="changeQty('${name}', -1)">−</button>
                <span>${cart[name].qty}</span>
                <button class="qty-btn" onclick="changeQty('${name}', 1)">+</button>
            </div>
            <span class="cart-item-price">${cart[name].price * cart[name].qty} грн</span>
            <button class="qty-btn" onclick="removeFromCart('${name}')" style="color:#e74c3c;">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        </div>
    `).join('');
}

function openCart() {
    renderCartItems();
    document.getElementById('cart-panel').classList.add('open');
    document.getElementById('cart-overlay').classList.add('active');
}

function closeCart() {
    document.getElementById('cart-panel').classList.remove('open');
    document.getElementById('cart-overlay').classList.remove('active');
}

function checkout() {
    if (Object.keys(cart).length === 0) {
        showToast('❌ Кошик порожній!');
        return;
    }
    cart = {};
    updateCartUI();
    renderCartItems();
    closeCart();
    showToast('🎉 Замовлення оформлено! Дякуємо!');
}

// ===================== LIKES / WISHLIST =====================
let wishlist = [];

function toggleLike(btn, event) {
    event.stopPropagation();
    const card = btn.closest('.card');
    const name = card.dataset.name;
    const icon = btn.querySelector('i');

    btn.classList.toggle('liked');
    btn.classList.add('pop');
    setTimeout(() => btn.classList.remove('pop'), 300);

    if (btn.classList.contains('liked')) {
        icon.className = 'fa-solid fa-heart';
        if (!wishlist.includes(name)) wishlist.push(name);
        showToast(`❤️ ${name} додано до вподобаних`);
    } else {
        icon.className = 'fa-regular fa-heart';
        wishlist = wishlist.filter(n => n !== name);
    }

    document.getElementById('wishlist-count').textContent = wishlist.length;
}

function openWishlist() {
    const section = document.getElementById('wishlist-section');
    const container = document.getElementById('wishlist-cards');

    if (wishlist.length === 0) {
        showToast('💔 Ще немає вподобаних товарів');
        return;
    }

    const allCards = document.querySelectorAll('.card');
    const found = [...allCards].filter(c => wishlist.includes(c.dataset.name));
    container.innerHTML = found.map(c => c.outerHTML).join('');

    section.style.display = 'block';
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeWishlist() {
    document.getElementById('wishlist-section').style.display = 'none';
}

// ===================== SEARCH + FILTER =====================
const searchInput = document.getElementById("search");
const filterSelect = document.getElementById("filter");

function update() {
    const text = searchInput.value.toLowerCase();
    const cat = filterSelect.value;

    document.querySelectorAll(".card").forEach(card => {
        const name = (card.dataset.name || '').toLowerCase();
        const cardNameEl = card.querySelector('.card-name');
        const cardName = cardNameEl ? cardNameEl.textContent.toLowerCase() : '';
        const cardCat = card.dataset.cat || card.dataset.name || '';

        const okText = name.includes(text) || cardName.includes(text);
        const okCat = cat === "all" || cardCat === cat || name === cat.toLowerCase();
        card.style.display = (okText && okCat) ? "block" : "none";
    });
}

searchInput.addEventListener("input", update);
filterSelect.addEventListener("change", update);

function filterByCategory(cat) {
    filterSelect.value = cat;
    update();
    const offers = document.getElementById('offers-section');
    if (offers) offers.scrollIntoView({ behavior: 'smooth' });
}

function scrollToOffers() {
    const s = document.getElementById('offers-section');
    if (s) s.scrollIntoView({ behavior: 'smooth' });
}

function scrollToCategories() {
    const s = document.getElementById('categories-section');
    if (s) s.scrollIntoView({ behavior: 'smooth' });
}

// ===================== THEME =====================
function toggleTheme() {
    document.body.classList.toggle("dark");
    const icon = document.getElementById('theme-icon');
    if (document.body.classList.contains('dark')) {
        icon.className = 'fa-solid fa-sun';
    } else {
        icon.className = 'fa-solid fa-moon';
    }
}

// ===================== NOTIFICATIONS =====================
function toggleNotif() {
    const d = document.getElementById('notif-dropdown');
    d.style.display = d.style.display === 'none' ? 'block' : 'none';
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('#notif-btn') && !e.target.closest('.notif-dropdown')) {
        const d = document.getElementById('notif-dropdown');
        if (d) d.style.display = 'none';
    }
});

// ===================== TOAST =====================
let toastTimer;
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

// ===================== CARD CLICK → buyn/index.html =====================
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
        const name = card.dataset.name || '';
        window.location.href = "buyn/index.html?product=" + encodeURIComponent(name);
    });
});
