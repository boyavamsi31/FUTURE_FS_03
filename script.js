// --- Global Cart State ---
let cart = [];

// --- Light / Dark Theme Switching Logic ---
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    if (document.body.classList.contains('dark-theme')) {
        themeToggle.innerText = '☀️';
    } else {
        themeToggle.innerText = '🌙';
    }
});

// --- Element Selectors ---
const cartIconBtn = document.getElementById('cart-icon-btn');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountBadge = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');
const toastContainer = document.getElementById('toast-container');

const orderModal = document.getElementById('order-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const billItemsList = document.getElementById('bill-items-list');
const billGrandTotal = document.getElementById('bill-grand-total');

// --- Interactive Events ---

// Open / Close Cart Sidebar Drawers
cartIconBtn.addEventListener('click', () => cartModal.style.display = 'block');
closeCartBtn.addEventListener('click', () => cartModal.style.display = 'none');

// Menu Add-To-Cart listener
document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const name = e.target.getAttribute('data-item');
        const price = parseInt(e.target.getAttribute('data-price'));
        addToCart(name, price);
        showToastPopup(`${name} added to cart!`);
    });
});

// Quantity Modification within the Cart Sidebar
cartItemsContainer.addEventListener('click', (e) => {
    const itemName = e.target.getAttribute('data-name');
    if (!itemName) return;
    if (e.target.classList.contains('plus-qty')) {
        modifyItemQty(itemName, 1);
    } else if (e.target.classList.contains('minus-qty')) {
        modifyItemQty(itemName, -1);
    }
});

// Checkout and Order Execution Event
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    compileBillReceipt();
    cartModal.style.display = 'none';
    orderModal.style.display = 'flex';
});

// Dismiss Confirmation Modal Box
closeModalBtn.addEventListener('click', () => {
    orderModal.style.display = 'none';
    cart = [];
    updateCartDisplay();
});


// --- Core Architectural Methods ---

function addToCart(name, price) {
    const existingProduct = cart.find(item => item.name === name);
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    updateCartDisplay();
}

function modifyItemQty(name, delta) {
    const item = cart.find(i => i.name === name);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.name !== name);
    }
    updateCartDisplay();
}

function updateCartDisplay() {
    cartItemsContainer.innerHTML = '';
    let grandTotal = 0;
    let badgeItemCount = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align: center; color: var(--text-muted);">Your cart is empty.</p>`;
    } else {
        cart.forEach(item => {
            const subtotal = item.price * item.quantity;
            grandTotal += subtotal;
            badgeItemCount += item.quantity;

            const cartRow = document.createElement('div');
            cartRow.style.cssText = "display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;";
            cartRow.innerHTML = `
                <div>
                    <h4 style="margin: 0; font-size:0.95rem;">${item.name}</h4>
                    <span style="color: var(--text-muted); font-size: 0.85rem;">₹${item.price} × ${item.quantity}</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <button class="minus-qty" data-name="${item.name}" style="padding: 2px 8px; cursor: pointer; font-weight: bold;">-</button>
                    <span style="font-weight: bold; min-width: 15px; text-align: center;">${item.quantity}</span>
                    <button class="plus-qty" data-name="${item.name}" style="padding: 2px 8px; cursor: pointer; font-weight: bold;">+</button>
                    <span style="margin-left: 8px; font-weight: bold; min-width: 50px; text-align: right;">₹${subtotal}</span>
                </div>
            `;
            cartItemsContainer.appendChild(cartRow);
        });
    }
    cartTotalElement.innerText = `₹${grandTotal}`;
    cartCountBadge.innerText = badgeItemCount;
}

// Beautiful Pop-up Notice (Toast) Engine
function showToastPopup(message) {
    const toast = document.createElement('div');
    toast.style.cssText = "background: var(--bg-card); color: var(--text-main); border-left: 4px solid var(--success); padding: 12px 20px; border-radius: 6px; box-shadow: 0 5px 15px rgba(0,0,0,0.15); display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 0.9rem; animation: slideIn 0.3s ease forward;";
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--success);"></i> ${message}`;
    
    toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

function compileBillReceipt() {
    billItemsList.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        const row = document.createElement('div');
        row.style.cssText = "display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 6px;";
        row.innerHTML = `<span>${item.name} (x${item.quantity})</span><span>₹${subtotal}</span>`;
        billItemsList.appendChild(row);
    });
    billGrandTotal.innerText = `₹${total}`;
}