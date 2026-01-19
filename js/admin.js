/* ============================================
   CHEZ MANDELA - ADMIN DASHBOARD LOGIC
   ============================================ */

// State
let orders = {};
let currentFilter = 'active';
let soundEnabled = true;
let itemCounts = {};
let isDemo = true;

// DOM Elements
const elements = {
    ordersGrid: null,
    soundToggle: null,
    soundIcon: null,
    statusDot: null,
    connectionText: null,
    notificationSound: null,
    newOrderFlash: null,
    toast: null,
    demoBanner: null,
    // Stats
    pendingCount: null,
    preparingCount: null,
    todayOrders: null,
    todayRevenue: null,
    pendingBadge: null,
    popularItems: null
};

// Initialize
function init() {
    // Cache DOM elements
    elements.ordersGrid = document.getElementById('ordersGrid');
    elements.soundToggle = document.getElementById('soundToggle');
    elements.statusDot = document.getElementById('statusDot');
    elements.connectionText = document.getElementById('connectionText');
    elements.notificationSound = document.getElementById('notificationSound');
    elements.newOrderFlash = document.getElementById('newOrderFlash');
    elements.toast = document.getElementById('toast');
    elements.demoBanner = document.getElementById('demoBanner');
    elements.pendingCount = document.getElementById('pendingCount');
    elements.preparingCount = document.getElementById('preparingCount');
    elements.todayOrders = document.getElementById('todayOrders');
    elements.todayRevenue = document.getElementById('todayRevenue');
    elements.pendingBadge = document.getElementById('pendingBadge');
    elements.popularItems = document.getElementById('popularItems');

    setupEventListeners();

    // Initialize Firebase
    if (initializeFirebase()) {
        isDemo = false;
        if (elements.demoBanner) {
            elements.demoBanner.style.display = 'none';
        }
        listenToOrders();
    } else {
        elements.statusDot.classList.add('offline');
        elements.connectionText.textContent = 'Mode Démo';
    }
}

// Firebase Listeners
function listenToOrders() {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    db.ref('orders')
        .orderByChild('timestamp')
        .startAt(todayStart.getTime())
        .on('value', (snapshot) => {
            const newOrders = snapshot.val() || {};

            // Check for new pending orders
            Object.keys(newOrders).forEach(key => {
                if (!orders[key] && newOrders[key].status === 'pending') {
                    playNotification();
                }
            });

            orders = newOrders;
            updateStats();
            renderOrders();
        });
}

// Render Functions
function renderOrders() {
    const filteredOrders = filterOrders(Object.entries(orders));

    if (filteredOrders.length === 0) {
        elements.ordersGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🍺</div>
                <p class="empty-text">Aucune commande ${getFilterText()}</p>
            </div>
        `;
        return;
    }

    // Sort by timestamp
    filteredOrders.sort((a, b) => {
        if (a[1].status === 'pending' && b[1].status !== 'pending') return -1;
        if (b[1].status === 'pending' && a[1].status !== 'pending') return 1;
        return a[1].timestamp - b[1].timestamp;
    });

    elements.ordersGrid.innerHTML = filteredOrders.map(([id, order]) => `
        <div class="order-card ${order.status}" data-id="${id}">
            <div class="order-header">
                <div class="order-table">
                    <div class="table-number">${order.table}</div>
                    <span class="table-label">Table</span>
                </div>
                <div class="order-meta">
                    <div class="order-id">#${id.slice(-6).toUpperCase()}</div>
                    <div class="order-time">${formatTime(order.timestamp)}</div>
                </div>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <span>
                            <span class="item-qty">${item.quantity}</span>
                            <span class="item-name">${item.name}</span>
                        </span>
                        <span class="item-price">${item.price * item.quantity} €</span>
                    </div>
                `).join('')}
            </div>
            <div class="order-total">
                <span>Total</span>
                <span class="order-total-amount">${order.total} €</span>
            </div>
            <div class="order-actions">
                ${getActionButtons(id, order.status)}
            </div>
        </div>
    `).join('');
}

function getActionButtons(id, status) {
    switch (status) {
        case 'pending':
            return `<button class="action-btn primary" onclick="updateStatus('${id}', 'preparing')">Accepter</button>`;
        case 'preparing':
            return `
                <button class="action-btn primary" onclick="updateStatus('${id}', 'ready')">Prêt</button>
                <button class="action-btn secondary" onclick="updateStatus('${id}', 'pending')">Retour</button>
            `;
        case 'ready':
            return `
                <button class="action-btn primary" onclick="updateStatus('${id}', 'served')">Servi</button>
                <button class="action-btn secondary" onclick="updateStatus('${id}', 'preparing')">Retour</button>
            `;
        case 'served':
            return `<button class="action-btn secondary" disabled>Terminé</button>`;
        default:
            return '';
    }
}

function filterOrders(orderEntries) {
    switch (currentFilter) {
        case 'active':
            return orderEntries.filter(([, o]) => ['pending', 'preparing', 'ready'].includes(o.status));
        case 'pending':
            return orderEntries.filter(([, o]) => o.status === 'pending');
        case 'preparing':
            return orderEntries.filter(([, o]) => o.status === 'preparing');
        case 'ready':
            return orderEntries.filter(([, o]) => o.status === 'ready');
        case 'all':
        default:
            return orderEntries;
    }
}

function getFilterText() {
    switch (currentFilter) {
        case 'pending': return 'en attente';
        case 'preparing': return 'en préparation';
        case 'ready': return 'prête';
        default: return '';
    }
}

// Order Actions
async function updateStatus(orderId, newStatus) {
    if (isDemo) {
        orders[orderId].status = newStatus;
        updateStats();
        renderOrders();
        showToast(`Commande mise à jour: ${getStatusLabel(newStatus)}`);
        return;
    }

    try {
        await db.ref(`orders/${orderId}/status`).set(newStatus);
        showToast(`Commande mise à jour: ${getStatusLabel(newStatus)}`);
    } catch (error) {
        console.error('Update error:', error);
        showToast('Erreur de mise à jour', true);
    }
}

function getStatusLabel(status) {
    const labels = {
        pending: 'En attente',
        preparing: 'En préparation',
        ready: 'Prête',
        served: 'Servie'
    };
    return labels[status] || status;
}

// Stats
function updateStats() {
    const orderList = Object.values(orders);
    const pending = orderList.filter(o => o.status === 'pending').length;
    const preparing = orderList.filter(o => o.status === 'preparing').length;
    const total = orderList.length;
    const revenue = orderList.reduce((sum, o) => sum + (o.total || 0), 0);

    elements.pendingCount.textContent = pending;
    elements.preparingCount.textContent = preparing;
    elements.todayOrders.textContent = total;
    elements.todayRevenue.textContent = `${revenue} €`;
    elements.pendingBadge.textContent = pending;

    // Calculate popular items
    itemCounts = {};
    orderList.forEach(order => {
        (order.items || []).forEach(item => {
            itemCounts[item.name] = (itemCounts[item.name] || 0) + item.quantity;
        });
    });

    const sorted = Object.entries(itemCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    if (sorted.length > 0) {
        elements.popularItems.innerHTML = sorted.map(([name, count]) => `
            <div class="popular-item">
                <span class="popular-name">${name}</span>
                <span class="popular-count">${count}</span>
            </div>
        `).join('');
    } else {
        elements.popularItems.innerHTML = '<p style="color: rgba(245,240,230,0.4); font-size: 0.9rem;">Pas encore de données</p>';
    }
}

// Notifications
function playNotification() {
    if (!soundEnabled) return;

    elements.newOrderFlash.classList.add('active');
    setTimeout(() => elements.newOrderFlash.classList.remove('active'), 500);

    try {
        elements.notificationSound.currentTime = 0;
        elements.notificationSound.play().catch(() => {});
    } catch (e) {}
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    elements.soundToggle.classList.toggle('muted', !soundEnabled);
    elements.soundToggle.innerHTML = `<span>${soundEnabled ? '🔊' : '🔇'}</span> Son ${soundEnabled ? 'activé' : 'coupé'}`;
}

// Demo Mode
function addDemoOrder() {
    const menuItems = [
        { name: 'Mandela Sunrise', price: 12 },
        { name: 'Ubuntu Mojito', price: 11 },
        { name: 'Castle Lager', price: 6 },
        { name: 'Biltong', price: 10 },
        { name: 'Piri Piri Chicken Wings', price: 14 },
        { name: 'Chenin Blanc', price: 8 },
        { name: 'Samosas', price: 8 }
    ];

    const randomItems = [];
    const numItems = Math.floor(Math.random() * 3) + 1;
    for (let i = 0; i < numItems; i++) {
        const item = menuItems[Math.floor(Math.random() * menuItems.length)];
        const existing = randomItems.find(ri => ri.name === item.name);
        if (existing) {
            existing.quantity++;
        } else {
            randomItems.push({ ...item, quantity: Math.floor(Math.random() * 2) + 1 });
        }
    }

    const order = {
        table: Math.floor(Math.random() * 10) + 1,
        items: randomItems,
        total: randomItems.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'pending',
        timestamp: Date.now()
    };

    const orderId = 'DEMO-' + Date.now();
    orders[orderId] = order;

    playNotification();
    updateStats();
    renderOrders();
    showToast('Nouvelle commande reçue !');
}

// Utilities
function formatTime(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

function showToast(message, isError = false) {
    elements.toast.textContent = message;
    elements.toast.style.background = isError ? 'var(--error)' : 'var(--success)';
    elements.toast.classList.add('show');
    setTimeout(() => elements.toast.classList.remove('show'), 3000);
}

// Event Listeners
function setupEventListeners() {
    elements.soundToggle.addEventListener('click', toggleSound);

    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.dataset.filter;
            renderOrders();
        });
    });
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', init);
