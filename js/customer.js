/* ============================================
   CHEZ MANDELA - CUSTOMER ORDERING LOGIC
   ============================================ */

// State
let cart = [];
let tableNumber = null;
let currentOrderId = null;
let showImages = true;

// DOM Elements
const elements = {
    tableModal: null,
    tableGrid: null,
    tableNumberEl: null,
    cartBtn: null,
    cartBadge: null,
    cartModal: null,
    cartOverlay: null,
    cartItems: null,
    cartTotal: null,
    closeCart: null,
    orderBtn: null,
    orderStatus: null,
    orderIdEl: null,
    toast: null,
    viewToggle: null
};

// Initialize
function init() {
    // Cache DOM elements
    elements.tableModal = document.getElementById('tableModal');
    elements.tableGrid = document.getElementById('tableGrid');
    elements.tableNumberEl = document.getElementById('tableNumber');
    elements.cartBtn = document.getElementById('cartBtn');
    elements.cartBadge = document.getElementById('cartBadge');
    elements.cartModal = document.getElementById('cartModal');
    elements.cartOverlay = document.getElementById('cartOverlay');
    elements.cartItems = document.getElementById('cartItems');
    elements.cartTotal = document.getElementById('cartTotal');
    elements.closeCart = document.getElementById('closeCart');
    elements.orderBtn = document.getElementById('orderBtn');
    elements.orderStatus = document.getElementById('orderStatus');
    elements.orderIdEl = document.getElementById('orderId');
    elements.toast = document.getElementById('toast');

    // Check URL for table number
    const urlParams = new URLSearchParams(window.location.search);
    const tableParam = urlParams.get('table');

    if (tableParam && !isNaN(tableParam) && tableParam >= 1 && tableParam <= 10) {
        setTable(parseInt(tableParam));
    } else {
        showTableModal();
    }

    // Check for saved view preference
    const savedView = localStorage.getItem('chezmandela_view');
    if (savedView) {
        showImages = savedView === 'images';
    }

    renderMenu();
    setupEventListeners();
    checkExistingOrder();
    initializeFirebase();
}

// Table Selection
function showTableModal() {
    elements.tableModal.classList.remove('hidden');
    elements.tableGrid.innerHTML = '';
    for (let i = 1; i <= 10; i++) {
        const btn = document.createElement('button');
        btn.className = 'table-select-btn';
        btn.textContent = i;
        btn.addEventListener('click', () => setTable(i));
        elements.tableGrid.appendChild(btn);
    }
}

function setTable(num) {
    tableNumber = num;
    elements.tableNumberEl.textContent = num;
    elements.tableModal.classList.add('hidden');
    localStorage.setItem('chezmandela_table', num);
}

// Menu Rendering
function renderMenu() {
    Object.keys(menuData).forEach(categoryKey => {
        const container = document.getElementById(categoryKey);
        if (!container) return;

        const items = menuData[categoryKey];
        container.innerHTML = items.map(item => renderMenuItem(item)).join('');
    });

    updateViewToggle();
}

function renderMenuItem(item) {
    const imageHtml = showImages ? `
        <div class="menu-item-image">
            ${item.image ?
                `<img src="${item.image}" alt="${item.name}" onerror="this.parentElement.innerHTML='<div class=\\'placeholder\\'>${item.icon || '🍸'}</div>'">` :
                `<div class="placeholder">${item.icon || '🍸'}</div>`
            }
        </div>
    ` : '';

    return `
        <div class="menu-item ${showImages ? '' : 'compact'}" data-id="${item.id}">
            ${imageHtml}
            <div class="menu-item-content">
                <div class="item-info">
                    <div class="item-header">
                        <span class="item-name">${item.name}</span>
                        <span class="item-price">${item.price} €</span>
                    </div>
                    <p class="item-desc">${item.desc}</p>
                </div>
                <button class="add-btn" onclick="addToCart('${item.id}', '${item.name.replace(/'/g, "\\'")}', ${item.price})">
                    ${showImages ? '<span>+</span> Ajouter' : '+'}
                </button>
            </div>
        </div>
    `;
}

function toggleView(mode) {
    showImages = mode === 'images';
    localStorage.setItem('chezmandela_view', mode);
    renderMenu();
}

function updateViewToggle() {
    const toggle = document.getElementById('viewToggle');
    if (toggle) {
        toggle.innerHTML = `
            <button class="view-btn ${showImages ? 'active' : ''}" onclick="toggleView('images')">Avec images</button>
            <button class="view-btn ${!showImages ? 'active' : ''}" onclick="toggleView('compact')">Compact</button>
        `;
    }
}

// Cart Functions
function addToCart(id, name, price) {
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    updateCartUI();
    showToast(`${name} ajouté au panier`);
}

function removeFromCart(id) {
    const index = cart.findIndex(item => item.id === id);
    if (index > -1) {
        if (cart[index].quantity > 1) {
            cart[index].quantity--;
        } else {
            cart.splice(index, 1);
        }
    }
    updateCartUI();
    renderCartItems();
}

function increaseQty(id) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity++;
        updateCartUI();
        renderCartItems();
    }
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    elements.cartBadge.textContent = totalItems;
    elements.cartTotal.textContent = `${totalPrice} €`;

    if (totalItems > 0) {
        elements.cartBtn.classList.remove('empty');
    } else {
        elements.cartBtn.classList.add('empty');
    }
}

function renderCartItems() {
    if (cart.length === 0) {
        elements.cartItems.innerHTML = '<div class="cart-empty">Votre panier est vide</div>';
        elements.orderBtn.disabled = true;
        return;
    }

    elements.orderBtn.disabled = false;
    elements.cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price} € × ${item.quantity}</div>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="removeFromCart('${item.id}')">−</button>
                <span class="cart-item-qty">${item.quantity}</span>
                <button class="qty-btn" onclick="increaseQty('${item.id}')">+</button>
            </div>
        </div>
    `).join('');
}

function openCart() {
    renderCartItems();
    elements.cartModal.classList.add('open');
    elements.cartOverlay.classList.add('open');
}

function closeCartModal() {
    elements.cartModal.classList.remove('open');
    elements.cartOverlay.classList.remove('open');
}

// Order Functions
async function submitOrder() {
    if (cart.length === 0 || !tableNumber) return;

    const order = {
        table: tableNumber,
        items: cart.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
        })),
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'pending',
        timestamp: Date.now()
    };

    elements.orderBtn.disabled = true;
    elements.orderBtn.textContent = 'Envoi en cours...';

    try {
        if (isFirebaseReady()) {
            // Firebase mode
            const orderRef = await db.ref('orders').push(order);
            currentOrderId = orderRef.key;
            localStorage.setItem('chezmandela_order', currentOrderId);
            listenToOrderStatus(currentOrderId);
        } else {
            // Demo mode
            currentOrderId = 'DEMO-' + Date.now();
            localStorage.setItem('chezmandela_order', currentOrderId);
            simulateOrderProgress();
        }

        // Clear cart and show success
        cart = [];
        updateCartUI();
        closeCartModal();
        showOrderStatus('pending');
        showToast('Commande envoyée !');

    } catch (error) {
        console.error('Order error:', error);
        showToast('Erreur - Réessayez', 'error');
    }

    elements.orderBtn.disabled = false;
    elements.orderBtn.textContent = 'Commander';
}

function listenToOrderStatus(orderId) {
    if (!isFirebaseReady()) return;

    db.ref(`orders/${orderId}`).on('value', (snapshot) => {
        const order = snapshot.val();
        if (order) {
            showOrderStatus(order.status);
            if (order.status === 'served') {
                setTimeout(() => {
                    elements.orderStatus.classList.remove('visible');
                    localStorage.removeItem('chezmandela_order');
                }, 5000);
            }
        }
    });
}

function showOrderStatus(status) {
    elements.orderStatus.classList.add('visible');
    elements.orderIdEl.textContent = currentOrderId ? `#${currentOrderId.slice(-6).toUpperCase()}` : '';

    const steps = ['pending', 'preparing', 'ready', 'served'];
    const currentIndex = steps.indexOf(status);

    document.querySelectorAll('.status-step').forEach((step, index) => {
        step.classList.remove('active', 'completed');
        if (index < currentIndex) {
            step.classList.add('completed');
        } else if (index === currentIndex) {
            step.classList.add('active');
        }
    });
}

function simulateOrderProgress() {
    const statuses = ['pending', 'preparing', 'ready', 'served'];
    let currentIndex = 0;

    showOrderStatus(statuses[currentIndex]);

    const interval = setInterval(() => {
        currentIndex++;
        if (currentIndex < statuses.length) {
            showOrderStatus(statuses[currentIndex]);
            if (statuses[currentIndex] === 'ready') {
                showToast('Votre commande est prête !');
            }
        } else {
            clearInterval(interval);
            setTimeout(() => {
                elements.orderStatus.classList.remove('visible');
            }, 3000);
        }
    }, 5000);
}

function checkExistingOrder() {
    const savedOrder = localStorage.getItem('chezmandela_order');
    if (savedOrder && isFirebaseReady()) {
        currentOrderId = savedOrder;
        listenToOrderStatus(savedOrder);
    }
}

// Utilities
function showToast(message, type = 'success') {
    elements.toast.textContent = message;
    elements.toast.className = `toast ${type}`;
    elements.toast.classList.add('show');
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, 3000);
}

// Event Listeners
function setupEventListeners() {
    elements.cartBtn.addEventListener('click', openCart);
    elements.closeCart.addEventListener('click', closeCartModal);
    elements.cartOverlay.addEventListener('click', closeCartModal);
    elements.orderBtn.addEventListener('click', submitOrder);
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', init);
