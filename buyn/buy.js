// ===================== PRODUCT DATA =====================
const PRODUCTS = {
    'Куртка H&M':        { old: '1200 грн', price: 750,  img: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=300&h=220&fit=crop' },
    'Пуховик Nike':      { old: '1800 грн', price: 920,  img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=220&fit=crop' },
    "Джинси Levi's":     { old: '900 грн',  price: 480,  img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=220&fit=crop' },
    'Футболка Adidas':   { old: '350 грн',  price: 180,  img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=220&fit=crop' },
    'Nike Air Max':      { old: '1400 грн', price: 650,  img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=220&fit=crop' },
    'Светр Zara':        { old: '550 грн',  price: 290,  img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=220&fit=crop' },
    'Плаття літнє':      { old: '600 грн',  price: 420,  img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=220&fit=crop' },
    'Adidas Stan Smith':  { old: '1100 грн', price: 550,  img: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=300&h=220&fit=crop' },
    'Сумка шкіряна':     { old: '690 грн',  price: 380,  img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=220&fit=crop' },
    'Шорти джинсові':    { old: '500 грн',  price: 350,  img: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=300&h=220&fit=crop' },
    'Бомбер Tommy':      { old: '2200 грн', price: 1100, img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300&h=220&fit=crop' },
    'Поло Ralph Lauren': { old: '350 грн',  price: 150,  img: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300&h=220&fit=crop' },
    'iPhone 12 64GB':    { old: '8500 грн', price: 4200, img: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=220&fit=crop' },
    'Samsung A52':       { old: '5000 грн', price: 2800, img: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300&h=220&fit=crop' },
    'AirPods Pro':       { old: '3200 грн', price: 1500, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=220&fit=crop' },
    'MacBook Air M1':    { old: '14000 грн',price: 6500, img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&h=220&fit=crop' },
    'JBL Flip 5':        { old: '2000 грн', price: 980,  img: 'https://images.unsplash.com/photo-1548181836-0408a0b33e40?w=300&h=220&fit=crop' },
    'Apple Watch SE':    { old: '2800 грн', price: 1200, img: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&h=220&fit=crop' },
    'Окуляри Ray-Ban':   { old: '400 грн',  price: 240,  img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=220&fit=crop' },
    'Ремінь шкіряний':   { old: '350 грн',  price: 190,  img: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=300&h=220&fit=crop' },
    'Рюкзак Herschel':   { old: '500 грн',  price: 320,  img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=220&fit=crop' },
    'Шапка вовняна':     { old: '280 грн',  price: 160,  img: 'https://images.unsplash.com/photo-1529336953128-a85760f58cb5?w=300&h=220&fit=crop' },
    'Converse All Star':  { old: '900 грн',  price: 430,  img: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=300&h=220&fit=crop' },
    'Годинник Casio':    { old: '420 грн',  price: 280,  img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=220&fit=crop' },
};

const DELIVERY_COST = { nova: 80, ukr: 50, pickup: 0 };

let qty = 1;
let currentProduct = null;
let currentStep = 1;

// ===================== INIT =====================
window.addEventListener('DOMContentLoaded', () => {
    // Зчитуємо товар з URL: buyn/index.html?product=Куртка
    const params = new URLSearchParams(window.location.search);
    const name = params.get('product') || 'Кросівки';

    currentProduct = PRODUCTS[name] || PRODUCTS['Кросівки'];

    document.getElementById('product-name').textContent = name;
    document.getElementById('product-img').src = currentProduct.img;
    document.getElementById('product-old').textContent = currentProduct.old;
    document.getElementById('product-new').textContent = currentProduct.price + ' грн';

    document.getElementById('sum-name').textContent = name;

    updateSummary();
});

// ===================== QTY =====================
function changeQty(delta) {
    qty = Math.max(1, qty + delta);
    document.getElementById('qty-display').textContent = qty;
    document.getElementById('sum-qty').textContent = '× ' + qty;
    updateSummary();
}

// ===================== SIZE =====================
function selectSize(btn) {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// ===================== DELIVERY =====================
function updateDeliveryCost() {
    const val = document.querySelector('input[name="delivery"]:checked').value;
    const cost = DELIVERY_COST[val];

    const row = document.getElementById('sum-delivery-row');
    const el  = document.getElementById('sum-delivery');

    if (val === 'pickup') {
        el.textContent = 'Безкоштовно';
        row.style.color = '#2ecc71';
    } else {
        el.textContent = cost + ' грн';
        row.style.color = '';
    }

    // показуємо/ховаємо поля адреси
    document.getElementById('address-fields').style.display =
        val === 'pickup' ? 'none' : 'grid';

    updateSummary();
}

// ===================== PAYMENT =====================
function selectPay(type) {
    document.querySelectorAll('.pay-opt').forEach(el => el.classList.remove('active-pay'));
    document.getElementById('pay-' + type + '-lbl').classList.add('active-pay');
    document.getElementById('card-fields').style.display = type === 'card' ? 'block' : 'none';
}

// ===================== SUMMARY =====================
function updateSummary() {
    if (!currentProduct) return;

    const deliveryVal = document.querySelector('input[name="delivery"]:checked');
    const deliveryCost = deliveryVal ? DELIVERY_COST[deliveryVal.value] : 80;
    const subtotal = currentProduct.price * qty;
    const total = subtotal + deliveryCost;

    document.getElementById('sum-price').textContent = subtotal + ' грн';
    document.getElementById('sum-total').textContent = total + ' грн';
}

// ===================== STEPS =====================
function goStep(num) {
    // Validate step 2
    if (num === 3) {
        const delivery = document.querySelector('input[name="delivery"]:checked').value;
        if (delivery !== 'pickup') {
            const city = document.getElementById('city').value.trim();
            const addr = document.getElementById('address').value.trim();
            if (!city || !addr) {
                showToast('⚠️ Заповніть місто та адресу');
                markError('city', !city);
                markError('address', !addr);
                return;
            }
        }
    }

    // Hide all
    for (let i = 1; i <= 3; i++) {
        document.getElementById('step-' + i).classList.add('hidden');
        const ind = document.getElementById('step-ind-' + i);
        ind.classList.remove('active', 'done');
        if (i < num) ind.classList.add('done');
    }

    document.getElementById('step-' + num).classList.remove('hidden');
    document.getElementById('step-ind-' + num).classList.add('active');
    currentStep = num;

    // Mark done steps with checkmark
    for (let i = 1; i < num; i++) {
        const numEl = document.getElementById('step-ind-' + i).querySelector('.step-num');
        numEl.innerHTML = '<i class="fa-solid fa-check" style="font-size:13px;"></i>';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function markError(id, isError) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('error', isError);
    el.addEventListener('input', () => el.classList.remove('error'), { once: true });
}

// ===================== CARD FORMATTING =====================
function formatCard(input) {
    let val = input.value.replace(/\D/g, '').substring(0, 16);
    input.value = val.replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(input) {
    let val = input.value.replace(/\D/g, '').substring(0, 4);
    if (val.length >= 2) val = val.substring(0, 2) + '/' + val.substring(2);
    input.value = val;
}

// ===================== SUBMIT ORDER =====================
function submitOrder() {
    const fname = document.getElementById('fname').value.trim();
    const lname = document.getElementById('lname').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (!fname || !lname || !phone) {
        showToast("⚠️ Заповніть ім'я, прізвище та телефон");
        markError('fname', !fname);
        markError('lname', !lname);
        markError('phone', !phone);
        return;
    }

    // Якщо картка — перевіряємо номер
    const payType = document.querySelector('input[name="pay"]:checked').value;
    if (payType === 'card') {
        const cardNum = document.getElementById('card-num').value.replace(/\s/g, '');
        if (cardNum.length < 16) {
            showToast('⚠️ Введіть правильний номер картки');
            return;
        }
    }

    // Генеруємо номер замовлення
    const orderId = '#' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('order-id').textContent = orderId;

    // Показуємо success screen
    document.getElementById('success-screen').style.display = 'flex';
}

// ===================== TOAST =====================
let toastTimer;
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}
