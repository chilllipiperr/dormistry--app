// App State
let state = {
    currentScreen: 'home',
    cart: [],
    profile: {
        name: 'Ishaan Sharma',
        phone: '+91 98765 43210',
        email: 'ishaan.s@college.edu',
        photo: 'https://i.pravatar.cc/150?u=ishaan'
    },
    addresses: [
        { id: 1, label: 'Hostel A, Room 302', city: 'Pune', isDefault: true },
        { id: 2, label: 'Home', city: 'Mumbai', isDefault: false }
    ],
    paymentMethods: [
        { id: 1, type: 'Visa', number: '**** **** **** 4582', expiry: '09/25' }
    ],
    orders: [
        { id: 'ORD-5521', date: '20 Feb 2024', total: '₹449', status: 'Delivered', items: ['Clip-on Cool Fan'] },
        { id: 'ORD-5488', date: '15 Feb 2024', total: '₹898', status: 'Delivered', items: ['Desk Lamp for Late Nights', 'Quick Boil Kettle'] }
    ]
};

const products = [
    { id: 1, name: "Late Night Desk Lamp", price: 1299, category: "Electronics", image: "https://i.postimg.cc/k4X8xRXT/Lamp.png" },
    { id: 2, name: "Quick Boil Kettle", price: 1899, category: "Electronics", image: "https://i.postimg.cc/DzcLJPF5/KETTLE.png" },
    { id: 3, name: "Clip-on Cool Fan", price: 949, category: "Electronics", image: "https://i.postimg.cc/25xhb7mK/TABLE-FAN.png" },
    { id: 4, name: "Soft Glow Bedside Lamp", price: 1599, category: "Electronics", image: "https://i.postimg.cc/Jn4JbH42/AURA-NIGHT-BEDSIDE-LAMP.png" },
    { id: 5, name: "PlugNest Charging Dock", price: 1149, category: "Electronics", image: "https://i.postimg.cc/ZRK3rvKj/CHARGING-DOCK.png" },
    { id: 8, name: "Basic Bedding Set", price: 2499, category: "Comfort", image: "https://i.postimg.cc/7LN0GnDN/BASIC-BEDDING.png" },
    { id: 11, name: "Back Support Pillow", price: 1749, category: "Comfort", image: "https://i.postimg.cc/k5yK6v9N/BACK-PILLOW-SUPPORT.png" },
    { id: 12, name: "Relax Floor Cushion", price: 1149, category: "Comfort", image: "https://i.postimg.cc/LsSj8bdZ/FLOOR-CUSHION.png" }
];

const bundles = [
    { id: 101, name: "Study Kit", price: 2499, savings: "300", items: "Lamp + Pillow + Dock", image: "https://i.postimg.cc/fLTXxSTp/STUDY-KIT.png" },
    { id: 102, name: "Sleep Kit", price: 2899, savings: "450", items: "Comforter + Lamp + Blanket", image: "https://i.postimg.cc/bvRkD98Z/SLEEP-KIT.png" }
];

// Screen Switching
function switchScreen(screen) {
    state.currentScreen = screen;
    render();

    // Update nav active state
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.querySelector('span').innerText.toLowerCase() === screen) {
            item.classList.add('active');
        }
    });
}

// Rendering Logic
function render() {
    const container = document.getElementById('screen-container');
    container.innerHTML = '';

    const screenDiv = document.createElement('div');
    screenDiv.className = 'screen-animate';

    switch (state.currentScreen) {
        case 'home':
            screenDiv.innerHTML = `
                <div class="header" style="display:flex; justify-content:space-between; align-items:center;">
                    <h1 class="screen-title">Hey, ${state.profile.name.split(' ')[0]}!</h1>
                    <img src="${state.profile.photo}" style="width:40px; height:40px; border-radius:50%;">
                </div>
                <div class="search-bar">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input type="text" placeholder="Search for your dorm...">
                </div>
                <div class="section-label">Featured Deals</div>
                <div class="h-scroller">
                    ${products.slice(0, 3).map(p => `
                        <div class="h-card">
                            <img src="${p.image}" style="width:100%; height:120px; object-fit:cover; border-radius:10px;">
                            <h4 style="margin:5px 0; font-size:0.9rem;">${p.name}</h4>
                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                <span style="font-weight:700;">₹${p.price}</span>
                                <i class="fa-solid fa-circle-plus" style="color:var(--accent-olive); font-size:1.2rem; cursor:pointer;" onclick="addToCart(${p.id})"></i>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="section-label">Trending Bundles</div>
                ${bundles.map(b => `
                    <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
                        <div>
                            <h4 style="margin-bottom:4px;">${b.name}</h4>
                            <p style="font-size:0.75rem; color:var(--muted-sage);">${b.items}</p>
                            <span class="price">₹${b.price}</span>
                        </div>
                        <button class="btn btn-secondary" style="font-size:0.8rem; padding:0.5rem 1rem;" onclick="addBundleToCart(${b.id})">Add Kit</button>
                    </div>
                `).join('')}
                <div class="card" style="background:var(--accent-olive); color:white; margin-top:1rem; text-align:center;">
                    <h3>Find Your Room Vibe</h3>
                    <p style="font-size:0.8rem; margin:5px 0 10px;">Take our AI Quiz for personalized picks!</p>
                    <button class="btn" style="background:white; color:var(--accent-olive); width:100%;">Start Quiz</button>
                </div>
            `;
            break;

        case 'categories':
            renderCategories(screenDiv);
            break;

        case 'category-view':
            renderCategoryView(screenDiv);
            break;

        case 'gifting':
            renderGifting(screenDiv);
            break;

        case 'cart':
            renderCart(screenDiv);
            break;

        case 'profile':
            renderProfile(screenDiv);
            break;

        case 'edit-profile':
            renderEditProfile(screenDiv);
            break;

        case 'addresses':
            renderAddresses(screenDiv);
            break;

        case 'payment':
            renderPayment(screenDiv);
            break;

        case 'orders':
            renderOrders(screenDiv);
            break;
    }

    container.appendChild(screenDiv);
}

// Sub-renders
function renderCart(screenDiv) {
    if (state.cart.length === 0) {
        screenDiv.innerHTML = `
            <h1 class="screen-title">Your Cart</h1>
            <div style="text-align:center; margin-top:5rem;">
                <i class="fa-solid fa-cart-arrow-down" style="font-size:4rem; color:#eee;"></i>
                <p style="margin-top:1rem; color:var(--muted-sage);">Nothing here yet!</p>
                <button class="btn btn-primary" style="margin-top:1.5rem;" onclick="switchScreen('home')">Go Shopping</button>
            </div>
        `;
        return;
    }

    let total = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    screenDiv.innerHTML = `
        <h1 class="screen-title">Your Cart</h1>
        <div class="cart-scroll" style="margin-bottom:1rem;">
            ${state.cart.map((item, idx) => `
                <div class="card" style="display:flex; gap:1rem; align-items:center;">
                    <img src="${item.image}" style="width:60px; height:60px; border-radius:10px; object-fit:cover;">
                    <div style="flex:1;">
                        <h4 style="font-size:0.9rem;">${item.name}</h4>
                        <span style="font-weight:700;">₹${item.price}</span>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="card" style="background:var(--primary-beige); padding:1rem;">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
                <input type="checkbox" id="gift-cart-toggle">
                <label for="gift-cart-toggle">Send as personal gift</label>
            </div>
            <input type="text" placeholder="Add custom message..." style="width:100%; padding:0.8rem; border-radius:10px; border:1px solid #ddd; margin-bottom:10px;">
            <div style="display:flex; gap:10px; margin-bottom:10px;">
                <input type="text" placeholder="Gift Code" style="flex:1; padding:0.8rem; border-radius:10px; border:1px solid #ddd;">
                <button class="btn btn-secondary" style="font-size:0.8rem;">Apply</button>
            </div>
            <button class="btn btn-secondary" style="width:100%; background:var(--muted-sage);">Redeem Gift Card</button>
        </div>

        <div class="card" style="background:var(--light-gray);">
            <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
                <span>Total</span>
                <span style="font-weight:700;">₹${total}</span>
            </div>
        </div>
        <button class="btn btn-primary" onclick="simulateCheckout()">Checkout Now</button>
    `;
}

function renderProfile(screenDiv) {
    screenDiv.innerHTML = `
        <h1 class="screen-title">My Profile</h1>
        <div style="display:flex; align-items:center; gap:1.5rem; margin-bottom:2rem;">
            <div style="position:relative;">
                <img src="${state.profile.photo}" style="width:80px; height:80px; border-radius:50%;">
                <div style="position:absolute; bottom:0; right:0; background:var(--accent-olive); width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:0.7rem;">
                    <i class="fa-solid fa-camera"></i>
                </div>
            </div>
            <div>
                <h2 style="font-size:1.2rem;">${state.profile.name}</h2>
                <p style="font-size:0.85rem; color:var(--muted-sage);">${state.profile.phone}</p>
                <p style="font-size:0.85rem; color:var(--muted-sage);">${state.profile.email}</p>
            </div>
        </div>
        
        <div class="section-label">Settings</div>
        <div class="card" style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="switchScreen('edit-profile')">
            <span><i class="fa-solid fa-user-pen" style="margin-right:10px;"></i> Edit Account</span>
            <i class="fa-solid fa-chevron-right" style="font-size:0.8rem;"></i>
        </div>
        <div class="card" style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="switchScreen('addresses')">
            <span><i class="fa-solid fa-location-dot" style="margin-right:10px;"></i> Address Management</span>
            <i class="fa-solid fa-chevron-right" style="font-size:0.8rem;"></i>
        </div>
        <div class="card" style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="switchScreen('payment')">
            <span><i class="fa-solid fa-credit-card" style="margin-right:10px;"></i> Payment Methods</span>
            <i class="fa-solid fa-chevron-right" style="font-size:0.8rem;"></i>
        </div>
        <div class="card" style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="switchScreen('orders')">
            <span><i class="fa-solid fa-clock-rotate-left" style="margin-right:10px;"></i> Order History</span>
            <i class="fa-solid fa-chevron-right" style="font-size:0.8rem;"></i>
        </div>
        <button class="btn btn-secondary" style="width:100%; margin-top:1rem; background:#ff6b6b;" onclick="alert('Logged out!')">Logout</button>
    `;
}

function renderEditProfile(screenDiv) {
    screenDiv.innerHTML = `
        <div class="sub-screen-header">
            <i class="fa-solid fa-chevron-left back-btn" onclick="switchScreen('profile')"></i>
            <h1 class="screen-title" style="margin-bottom:0;">Edit Profile</h1>
        </div>
        <div class="input-group">
            <label>Full Name</label>
            <input type="text" id="edit-name" value="${state.profile.name}">
        </div>
        <div class="input-group">
            <label>Phone Number</label>
            <input type="text" id="edit-phone" value="${state.profile.phone}">
        </div>
        <div class="input-group">
            <label>Email Address</label>
            <input type="email" id="edit-email" value="${state.profile.email}">
        </div>
        <button class="btn btn-primary" onclick="saveProfile()">Save Changes</button>
    `;
}

function renderAddresses(screenDiv) {
    screenDiv.innerHTML = `
        <div class="sub-screen-header">
            <i class="fa-solid fa-chevron-left back-btn" onclick="switchScreen('profile')"></i>
            <h1 class="screen-title" style="margin-bottom:0;">Addresses</h1>
        </div>
        ${state.addresses.map(addr => `
            <div class="card" style="display:flex; justify-content:space-between; align-items:flex-start;">
                <div>
                    <h4 style="margin-bottom:5px;">${addr.label} ${addr.isDefault ? '<span class="savings" style="margin-left:5px;">Default</span>' : ''}</h4>
                    <p style="font-size:0.85rem; color:var(--muted-sage);">${addr.city}</p>
                </div>
                <div style="display:flex; gap:10px;">
                    <i class="fa-solid fa-pen" style="color:var(--muted-sage); cursor:pointer;" onclick="alert('Edit address')"></i>
                    <i class="fa-solid fa-trash" style="color:#ff6b6b; cursor:pointer;" onclick="deleteAddress(${addr.id})"></i>
                </div>
            </div>
        `).join('')}
        <button class="btn btn-secondary" style="width:100%;" onclick="addAddress()">+ Add New Address</button>
    `;
}

function renderPayment(screenDiv) {
    screenDiv.innerHTML = `
        <div class="sub-screen-header">
            <i class="fa-solid fa-chevron-left back-btn" onclick="switchScreen('profile')"></i>
            <h1 class="screen-title" style="margin-bottom:0;">Payment</h1>
        </div>
        ${state.paymentMethods.map(card => `
            <div class="card" style="background:var(--secondary-charcoal); color:white; padding:1.5rem;">
                <div style="display:flex; justify-content:space-between; margin-bottom:1.5rem;">
                    <span>${card.type}</span>
                    <i class="fa-solid fa-trash" style="cursor:pointer;" onclick="deleteCard(${card.id})"></i>
                </div>
                <div style="font-size:1.2rem; letter-spacing:2px; margin-bottom:1rem;">${card.number}</div>
                <div style="display:flex; justify-content:space-between; font-size:0.8rem; opacity:0.7;">
                    <span>VALID THRU</span>
                    <span>${card.expiry}</span>
                </div>
            </div>
        `).join('')}
        <button class="btn btn-secondary" style="width:100%;" onclick="addCard()">+ Add New Card</button>
    `;
}

function renderOrders(screenDiv) {
    screenDiv.innerHTML = `
        <div class="sub-screen-header">
            <i class="fa-solid fa-chevron-left back-btn" onclick="switchScreen('profile')"></i>
            <h1 class="screen-title" style="margin-bottom:0;">Order History</h1>
        </div>
        ${state.orders.map(order => `
            <div class="card">
                <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                    <span style="font-weight:700;">${order.id}</span>
                    <span class="savings">${order.status}</span>
                </div>
                <p style="font-size:0.8rem; color:var(--muted-sage); margin:5px 0;">${order.date}</p>
                <div style="font-size:0.85rem; margin:10px 0;">Items: ${order.items.join(', ')}</div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px; border-top:1px solid #eee; padding-top:10px;">
                    <span style="font-weight:700;">${order.total}</span>
                    <button class="btn btn-secondary" style="font-size:0.7rem; padding:0.4rem 0.8rem;" onclick="reorder('${order.id}')">Reorder</button>
                </div>
            </div>
        `).join('')}
    `;
}

// Actions
function addToCart(id) {
    const p = products.find(prod => prod.id === id);
    const existing = state.cart.find(c => c.id === id);
    if (existing) {
        existing.qty++;
    } else {
        state.cart.push({ ...p, qty: 1 });
    }
    updateBadge();
    animateBot("Added " + p.name + " to cart!");
}

function addBundleToCart(id) {
    const b = bundles.find(prod => prod.id === id);
    state.cart.push({ id: b.id, name: b.name, price: b.price, qty: 1, image: 'https://loremflickr.com/400/400/box,eco?lock=' + b.id });
    updateBadge();
    animateBot("Added " + b.name + " to cart!");
}

function removeFromCart(idx) {
    state.cart.splice(idx, 1);
    updateBadge();
    render();
}

function updateQty(idx, change) {
    state.cart[idx].qty += change;
    if (state.cart[idx].qty < 1) state.cart[idx].qty = 1;
    render();
}

function updateBadge() {
    const total = state.cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('app-cart-count').innerText = total;
}

function saveProfile() {
    state.profile.name = document.getElementById('edit-name').value;
    state.profile.phone = document.getElementById('edit-phone').value;
    state.profile.email = document.getElementById('edit-email').value;
    switchScreen('profile');
}

function addAddress() {
    const newAddr = { id: Date.now(), label: 'New Address', city: 'Enter City', isDefault: false };
    state.addresses.push(newAddr);
    render();
}

function deleteAddress(id) {
    state.addresses = state.addresses.filter(a => a.id !== id);
    render();
}

function addCard() {
    const newCard = { id: Date.now(), type: 'Mastercard', number: '**** **** **** ' + Math.floor(1000 + Math.random() * 9000), expiry: '12/28' };
    state.paymentMethods.push(newCard);
    render();
}

function deleteCard(id) {
    state.paymentMethods = state.paymentMethods.filter(c => c.id !== id);
    render();
}

function reorder(id) {
    alert("Order " + id + " items added to cart!");
    // Logic to add items back to cart
}

function simulateCheckout() {
    alert("Payment Successful! Order Confirmed.");
    state.orders.unshift({
        id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
        date: 'Today',
        total: '₹' + state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0),
        status: 'Preparing',
        items: state.cart.map(i => i.name)
    });
    state.cart = [];
    updateBadge();
    switchScreen('orders');
}

// Bot Logic
function toggleAppBot() {
    document.getElementById('app-bot').classList.toggle('open');
}

function handleBotInput(e) {
    if (e.key === 'Enter') sendBotMsg();
}

function sendBotMsg() {
    const inp = document.getElementById('bot-query');
    const msg = inp.value.trim();
    if (!msg) return;

    addMsgUI(msg, 'user');
    inp.value = '';

    setTimeout(() => {
        let reply = "I'm here to help you setup your dorm!";
        if (msg.toLowerCase().includes('kit') || msg.toLowerCase().includes('bundle')) {
            reply = "Our 'Study Kit' is trending right now. It includes a lamp, dock, and back pillow!";
        } else if (msg.toLowerCase().includes('cart')) {
            reply = "You have " + state.cart.length + " items in your cart.";
        }
        addMsgUI(reply, 'bot');
    }, 800);
}

function addMsgUI(text, sender) {
    const container = document.getElementById('bot-messages');
    container.innerHTML += `<div class="msg ${sender}">${text}</div>`;
    container.scrollTop = container.scrollHeight;
}

function animateBot(text) {
    // Mini feedback
    console.log("Bot Notification: " + text);
}

function renderCategories(screenDiv) {
    screenDiv.innerHTML = `
        <h1 class="screen-title">Categories</h1>
        <div class="cat-grid">
            <div class="cat-item" onclick="viewCategory('Electronics')"><i class="fa-solid fa-plug" style="color:var(--accent-olive);"></i> Electronics</div>
            <div class="cat-item" onclick="viewCategory('Comfort')"><i class="fa-solid fa-bed" style="color:var(--accent-olive);"></i> Comfort</div>
            <div class="cat-item" onclick="switchScreen('home')"><i class="fa-solid fa-gift" style="color:var(--accent-olive);"></i> Dorm Kits</div>
            <div class="cat-item" onclick="switchScreen('gifting')"><i class="fa-solid fa-gift-card" style="color:var(--accent-olive);"></i> Gifting</div>
            <div class="cat-item"><i class="fa-solid fa-box-open" style="color:var(--accent-olive);"></i> Storage</div>
            <div class="cat-item"><i class="fa-solid fa-mug-hot" style="color:var(--accent-olive);"></i> Kitchen</div>
        </div>
    `;
}

function viewCategory(cat) {
    state.selectedCategory = cat;
    switchScreen('category-view');
}

function renderCategoryView(screenDiv) {
    const filtered = products.filter(p => p.category === state.selectedCategory);
    screenDiv.innerHTML = `
        <div class="sub-screen-header">
            <i class="fa-solid fa-chevron-left back-btn" onclick="switchScreen('categories')"></i>
            <h1 class="screen-title" style="margin-bottom:0;">${state.selectedCategory}</h1>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
            ${filtered.map(p => `
                <div class="card" style="text-align:center;">
                    <img src="${p.image}" style="width:100%; height:100px; object-fit:cover; border-radius:10px;">
                    <h4 style="font-size:0.85rem; margin:8px 0;">${p.name}</h4>
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span style="font-weight:700;">₹${p.price}</span>
                        <i class="fa-solid fa-circle-plus" style="color:var(--accent-olive); cursor:pointer;" onclick="addToCart(${p.id})"></i>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderGifting(screenDiv) {
    screenDiv.innerHTML = `
        <h1 class="screen-title">Gifting</h1>
        <div class="card" style="background:var(--primary-beige); text-align:center; padding:2rem;">
            <i class="fa-solid fa-gift" style="font-size:3rem; color:var(--accent-olive); margin-bottom:1rem;"></i>
            <h3>Dormistry Gift Store</h3>
            <p style="font-size:0.9rem; color:var(--muted-sage); margin:10px 0;">Surprise your friends with the ultimate dorm setup.</p>
        </div>
        
        <div class="section-label">Gift Options</div>
        <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
            <span><i class="fa-solid fa-gift-card" style="margin-right:10px;"></i> Purchase Gift Card</span>
            <i class="fa-solid fa-chevron-right"></i>
        </div>
        <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
            <span><i class="fa-solid fa-note-sticky" style="margin-right:10px;"></i> Add a Custom Note</span>
            <i class="fa-solid fa-chevron-right"></i>
        </div>
        <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
            <span><i class="fa-solid fa-truck-fast" style="margin-right:10px;"></i> Scheduled Delivery</span>
            <i class="fa-solid fa-chevron-right"></i>
        </div>
        
        <div class="section-label">Recommended for Gifting</div>
        <div class="h-scroller">
            ${bundles.map(b => `
                <div class="h-card">
                    <img src="${b.image}" style="width:100%; height:100px; object-fit:cover; border-radius:10px;">
                    <h4 style="font-size:0.8rem; margin:5px 0;">${b.name}</h4>
                    <span style="font-weight:700;">₹${b.price}</span>
                </div>
            `).join('')}
        </div>
    `;
}

// Popup logic
function closeAppPopup() {
    document.getElementById('app-offer-popup').style.display = 'none';
}

window.addEventListener('load', () => {
    setTimeout(() => {
        const popup = document.getElementById('app-offer-popup');
        if (popup) popup.style.display = 'flex';
    }, 2500);
});

// Start
render();
updateBadge();
