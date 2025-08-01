document.addEventListener('DOMContentLoaded', function() {
    // Conversion rate (1 USD = 278 PKR)
    const USD_TO_PKR = 278;

    // Sample product data (prices now in PKR)
    const products = [
        {
            id: 1,
            name: "Airpode",
            description: "AirPods Pro Matte Black at the Best Price",
            price: Math.round(11 * USD_TO_PKR),
            image: "https://powerhouseexpress.com.pk/cdn/shop/files/airpods-pro-matte-black.webp?v=1745669498",
            category: "electronics"
        },
        {
            id: 2,
            name: "Dell Laptop",
            description: "Core I7 generation 4th 8gb ram 256ssd ",
            price: Math.round(120 * USD_TO_PKR),
            image: "data:image/jpeg;base64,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",
            category: "electronics"
        },
        {
            id: 3,
            name: "Wireless Headphones",
            description: "Noise cancelling wireless headphones",
            price: Math.round(14 * USD_TO_PKR),
            image: "https://www.laptab.com.pk/theme/mobile/205799/axsn7-6abyy.png",
            category: "electronics"
        },
        {
            id: 4,
            name: "Wadding Function dress",
            description: "White Bridal Dress",
            price: Math.round(37.99 * USD_TO_PKR),
            image: "https://baapparels.pk/cdn/shop/products/E54377FE-62AB-4BBD-BFA1-AD7749440DF0.jpg?v=1665508164",
            category: "clothing"
        },
        {
            id: 5,
            name: "Beautiful women dress",
            description: "Brand : CHARIZMA 2k24 3 Pieces Printed Volume",
            price: Math.round(13 * USD_TO_PKR),
            image: "https://seller.e-bazaaronline.com/public/images/products/664c94771a020.webp",
            category: "clothing"
        },
        {
            id: 6,
            name: "Hand beg",
            description: "Ladies Handbags New Style Women Bags Good Quality Pure Leather Purse Fashionable Unique Style Top Handle Bags Shoulder Backpacks For Ladies ",
            price: Math.round(149.99 * USD_TO_PKR),
            image: "https://static-01.daraz.pk/p/d0d17cbefba6c3d2920a788832a14b3d.jpg",
            category: "home"
        },
        {
            id: 7,
            name: "Smart Watch",
            description: "Beautiful smart Watch for boys",
            price: Math.round(3.99 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/e72736d4dcf374b2d268f855dfa1ce21.jpg_200x200q80.avif",
            category: "electronics"
        },
        {
            id: 8,
            name: "Premium T9 Metal Hair Trimmer for Men,",
            description: "Premium T9 Metal Hair Trimmer for Men,",
            price: Math.round(4 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/042ed358417458eebc596260d30bbd48.jpg_400x400q80.jpg_.webp",
            category: "home"
        },
        {
            id: 9,
            name: "HT09A HOTMAI Portable Speaker",
            description: "Speaker Wired For Laptop/Mobile/MP4 Subwoofer Sounds Extra BASS",
            price: Math.round(5 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/13bca17f3cc3d6e48d77e5a5dad2f1af.jpg_200x200q80.jpg_.webp",
            category: "electronics"
        },
        {
            id: 10,
            name: "New stylish sneakers for men",
            description: "Walkend || Sneakers for men || shoes for men",
            price: Math.round(7 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/g/kf/Sb04cea1733b44c8281d9145e1801867dQ.jpg_200x200q80.jpg_.webp",
            catagory: "home"

        },
        {
            id: 11,
            name: "olive green & black printed ",
            description: " black printed summer tracksuit for men",
            price: Math.round(4.54 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/28d9abbfad98841e2c95fbf47d6fcdb8.jpg_200x200q80.jpg_.webp",
            catagory: "clothing"
        },
        {
            id: 12,
            name: "Laptop bag",
            description: "Laptop bag, Backpacks Travel bag",
            price: Math.round(4.24 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/b33834520d5e57524d8c46159505daba.jpg_200x200q80.jpg_.webp",
            catagory: "home"
        },
        {
            id: 13,
            name: "Airpods Bluetooth Wireless",
            description: "TWS I12 M19 Airpods Bluetooth Wireless Earbuds with Mic and Charging Case",
            price: Math.round(6.24 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/413ae149dd7d14fd89a97e1debe75580.jpg_400x400q80.jpg_.webp",
            catagory: "electronic",
        },
        {
            id: 14,
            name: "Mi Power Bank 10000mAh",
            description: "Mi Power Bank 10000mAh Portable Charger with Built in Cable and Micro USB Input",
            price: Math.round(7 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/g/kf/S21d6cbcaabc942dd8c26c3390e5b526cx.jpg_200x200q80.jpg_.webp",
            catagory: "electoniic",
        },
        {
            id: 15,
            name: "Login L-261 Bluetooth 5.3 Wireless Neckband",
            description: "Login L-261 Bluetooth 5.3 Wireless Neckband handsfree with ENC Mic",
            price: Math.round(2.53 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/4584dd2a6c8082d4f61b98ba88c83e77.png_200x200q80.png_.webp",
            catagory: "electronic",
        },
        {
            id: 16,
            name: "Wireless Bluetooth Headset 5.3 Bluetooth",
            description: "Wireless Bluetooth Headset 5.3 Bluetooth Protocol Earplug Type Strong Endurance Gaming Competitive Headphones TWS Running",
            price: Math.round(6 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/8fbd60d21ae94bf205274af96a6d4412.jpg_400x400q80.jpg_.webp",
            catagory: "electronic",
        },
        {
            id: 17,
            name: "Cap With Your Name",
            description: "Customized Cap With Your Name",
            price: Math.round(3.34 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/0cbb9e2d0741f172c487802382602260.jpg_200x200q80.jpg_.webp",
            catagory: "clothing",
        },
        {
            id: 18,
            name: "Orignal kmei Shaving Machine",
            description: "Rechargeable Hair Clipper Shaver beard Styling Trimmer Hair Removal machine for men",
            price: Math.round(7 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/477cedf7676e11277a00808edb2a498e.jpg_200x200q80.jpg_.webp",
            catagory: "electronic",
        },
         {
            id: 19,
            name: "Remote Controlled",
            description: "Remote Controlled Fast Modern Car 3D Light for Kids (Multi Colors)",
            price: Math.round(4 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/ff6e74d019dffea7fb38d11c55345c99.jpg_200x200q80.jpg_.webp",
            catagory: "electronic",
        },
        {
            id: 20,
            name: "RichMan Brown Round Neck Sweatshirt",
            description: "Trouser Tracksuit – Premium Sweatshirt & Trouser Set for Men and Women",
            price: Math.round(5 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/163d01aa53425d85ab9dcbcd0ee96d06.jpg_200x200q80.jpg_.webp",
            catagory: "clothing",
        },
         {
            id: 21,
            name: "Colors Matte Liquid Lipstick",
            description: "KS-ONE 12 Colors Matte Liquid Lipstick Set 2.5ml*12pcs",
            price: Math.round(5.43 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/f68729657b3f84fa65247bf562a4f659.jpg_200x200q80.jpg_.webp",
            catagory: "home",
        },
        {
            id: 22,
            name: "3 T-shirt",
            description: "Pack of 3 Crew Neck T-shirt",
            price: Math.round(6 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/9820aa9b34844e8f57cfe1dacfa2f867.jpg_200x200q80.jpg_.webp",
            catagory: "home",
        }, 
        {
            id: 23,
            name: "Ladies Fancy Hijab",
            description: "Ladies Fancy Hijab - Turkish Bridal Style, Free Size, Elegant Scarf for Formal Occasions",
            price: Math.round(4 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/17472f9e2a21fff229463d49ac94d7d5.jpg_200x200q80.jpg_.webp",
            catagory: "home",
        }, 
        {
            id: 24,
            name: "Oud Collection --- Arabic Perfume",
            description: "Oud Collection --- Arabic Perfume Dirham_Men - Eau De Perfume - 100ml",
            price: Math.round(4 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/54cf4014f208bec10334435939f4679c.jpg_150x150q80.jpg_.webp",
            catagory: "home",
        }, 
        {
            id: 25,
            name: "Rubik’s Cube",
            description: "The Original 3x3 Color-Matching Puzzle Classic Problem-Solving Challenging Brain Teaser Fidget Toy",
            price: Math.round(2.67 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/g/kf/S33b0b77f0bc24fa5887904a764d4d0fcd.png_150x150q80.avif",
            catagory: "home",
        }, 
        {
            id: 26,
            name: "Rechargeable Women's Face Hair",
            description: "2 in 1 Rechargeable Women's Face Hair Remover Epilator for women Machine for Upper Lip",
            price: Math.round(5 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/2eefbe114f6373deecf7bb1a7c55e3c4.jpg_150x150q80.jpg_.webp",
            catagory: "electronic",
        }, 
        {
            id: 27,
            name: "Blue Lady Perfume For Women",
            description: "Lady Perfume For Women | Rasasi Perfume | 40ml | Best for Women | Lady Blue | blue lady by rasasi Impression",
            price: Math.round(3 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/6a9bbada26b253139ea91014af83b93a.jpg_170x170q80.jpg_.webp",
            catagory: "home",
        }, 
        {
            id: 28,
            name: "F3 Mobile Screen Magnifier 3D",
            description: "F3 Mobile Screen Magnifier 3D Enlarged Display Stand for Smartphones Eyes Protection",
            price: Math.round(2.23 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/g/kf/Sd3a8ffd07bd64a65a6cb8f3a9f3c0e7db.jpg_170x170q80.jpg_.webp",
            catagory: "electronic",
        }, 
        {
            id: 29,
            name: "Wireless Headphones",
            description: "Wireless Headphones, P47 Bluetooth Foldable Headset with Microphone Support FM Radio TF for PC TV Smart Phones & Tablets Etc",
            price: Math.round(4.23 * USD_TO_PKR),
            image: "https://img.drz.lazcdn.com/static/pk/p/aa282f0fa33da0475eba13645a10720c.jpg_170x170q80.jpg_.webp",
            catagory: "electronic",
        }
    ];

    // Cart functionality
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let orders = JSON.parse(localStorage.getItem('orders')) || [];

    // DOM elements
    const productGrid = document.getElementById('product-grid');
    const sliderContainer = document.getElementById('sliderContainer');
    const cartIcon = document.querySelector('.cart-icon');
    const cartCount = document.querySelector('.cart-count');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.querySelector('.close-cart');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const checkoutBtn = document.querySelector('.checkout-btn');
    const buyModal = document.getElementById('buyModal');
    const closeBuy = document.querySelector('.close-buy');
    const buyForm = document.getElementById('buyForm');
    const selectedProductInfo = document.getElementById('selectedProductInfo');
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckout = document.querySelector('.close-checkout');
    const checkoutForm = document.getElementById('checkout-form');
    const checkoutItems = document.getElementById('checkout-items');
    const checkoutTotal = document.getElementById('checkout-total');
    const contactForm = document.getElementById('contact-form');
    const productFilters = document.querySelectorAll('.product-filters .filter-btn');
    const adminSection = document.getElementById('admin-section');
    const ordersList = document.getElementById('orders-list');
    const orderFilters = document.querySelectorAll('.order-filters .filter-btn');

    // Initialize the page
    function init() {
        renderProducts();
        renderSliderProducts();
        updateCartCount();
        
        // Check if admin view should be shown (for demo purposes)
        if(window.location.hash === '#admin') {
            adminSection.style.display = 'block';
            renderOrders();
        }
    }

    // Render products to the grid
    function renderProducts(filter = 'all') {
        productGrid.innerHTML = '';
        
        const filteredProducts = filter === 'all' 
            ? products 
            : products.filter(product => product.category === filter);
        
        filteredProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <div class="product-price">
                        <span class="price">Rs. ${product.price.toLocaleString()}</span>
                        <button class="add-to-cart" data-id="${product.id}">
                            <i class="fas fa-shopping-cart"></i>
                        </button>
                    </div>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
        
        // Add event listeners to add-to-cart buttons
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                addToCart(productId);
            });
        });
    }

    // Render products to the slider
    function renderSliderProducts() {
        sliderContainer.innerHTML = '';
        
        // Show only 5 products in the slider
        const sliderProducts = products.slice(0, 5);
        
        sliderProducts.forEach(product => {
            const sliderItem = document.createElement('div');
            sliderItem.className = 'product-card';
            sliderItem.style.minWidth = '200px';
            sliderItem.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>Rs. ${product.price.toLocaleString()}</p>
                    <button class="btn buy-now" data-id="${product.id}">Buy Now</button>
                </div>
            `;
            sliderContainer.appendChild(sliderItem);
        });
        
        // Add event listeners to buy-now buttons
        document.querySelectorAll('.buy-now').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                openBuyModal(productId);
            });
        });
    }

    // Add product to cart
    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        updateCart();
        showNotification(`${product.name} added to cart`);
    }

    // Update cart and local storage
    function updateCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCartItems();
    }

    // Update cart count in header
    function updateCartCount() {
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = count;
    }

    // Render cart items in modal
    function renderCartItems() {
        cartItems.innerHTML = '';
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p>Your cart is empty</p>';
            cartTotal.textContent = 'Rs. 0';
            return;
        }
        
        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">Rs. ${item.price.toLocaleString()}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn minus" data-id="${item.id}">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                </div>
                <button class="remove-item" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            cartItems.appendChild(cartItem);
        });
        
        cartTotal.textContent = `Rs. ${total.toLocaleString()}`;
        
        // Add event listeners to quantity buttons
        document.querySelectorAll('.quantity-btn').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                const isPlus = this.classList.contains('plus');
                const isMinus = this.classList.contains('minus');
                
                const item = cart.find(i => i.id === productId);
                if (!item) return;
                
                if (isPlus) {
                    item.quantity += 1;
                } else if (isMinus && item.quantity > 1) {
                    item.quantity -= 1;
                }
                
                updateCart();
            });
        });
        
        // Add event listeners to quantity inputs
        document.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                const newQuantity = parseInt(this.value) || 1;
                
                const item = cart.find(i => i.id === productId);
                if (item) {
                    item.quantity = newQuantity;
                    updateCart();
                }
            });
        });
        
        // Add event listeners to remove buttons
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                removeFromCart(productId);
            });
        });
    }

    // Remove item from cart
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCart();
    }

    // Open buy now modal for single product
    function openBuyModal(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        document.getElementById('selectedProduct').value = product.id;
        document.getElementById('selectedPrice').value = product.price;
        selectedProductInfo.textContent = `${product.name} - Rs. ${product.price.toLocaleString()}`;
        buyModal.style.display = 'block';
    }

    // Place order for single product
    function placeOrder(productId, quantity, orderDetails) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        const order = {
            id: Date.now(),
            date: new Date().toISOString(),
            status: 'pending',
            items: [{
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity,
                image: product.image
            }],
            total: product.price * quantity,
            customer: {
                name: orderDetails.name,
                phone: orderDetails.phone,
                address: orderDetails.address,
                city: orderDetails.city,
                state: orderDetails.state
            }
        };
        
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
        
        showNotification('Order placed successfully!');
        buyModal.style.display = 'none';
        buyForm.reset();
        
        if(window.location.hash === '#admin') {
            renderOrders();
        }
    }

    // Place order from cart
    function placeCartOrder(orderDetails) {
        const order = {
            id: Date.now(),
            date: new Date().toISOString(),
            status: 'pending',
            items: cart.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.image
            })),
            total: cart.reduce((total, item) => total + (item.price * item.quantity), 0),
            customer: {
                name: orderDetails.name,
                phone: orderDetails.phone,
                address: orderDetails.address,
                city: orderDetails.city
            }
        };
        
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
        
        // Clear cart
        cart = [];
        updateCart();
        
        showNotification('Order placed successfully!');
        checkoutModal.style.display = 'none';
        checkoutForm.reset();
        
        if(window.location.hash === '#admin') {
            renderOrders();
        }
    }

    // Render orders in admin panel
    function renderOrders(filter = 'all') {
        ordersList.innerHTML = '';
        
        const filteredOrders = filter === 'all' 
            ? orders 
            : orders.filter(order => order.status === filter);
        
        if (filteredOrders.length === 0) {
            ordersList.innerHTML = '<p>No orders found</p>';
            return;
        }
        
        filteredOrders.forEach(order => {
            const orderItem = document.createElement('div');
            orderItem.className = 'order-item';
            
            let itemsHtml = '';
            order.items.forEach(item => {
                itemsHtml += `
                    <div class="order-product">
                        <img src="${item.image}" alt="${item.name}" width="50">
                        <div>
                            <h4>${item.name}</h4>
                            <p>Rs. ${item.price.toLocaleString()} x ${item.quantity}</p>
                        </div>
                    </div>
                `;
            });
            
            orderItem.innerHTML = `
                <div class="order-header">
                    <div>
                        <h3>Order #${order.id}</h3>
                        <p>${new Date(order.date).toLocaleString()}</p>
                    </div>
                    <div class="status-badge ${order.status}">${order.status}</div>
                </div>
                <div class="order-products">
                    ${itemsHtml}
                </div>
                <div class="order-total">
                    <p>Total: Rs. ${order.total.toLocaleString()}</p>
                </div>
                <div class="customer-info">
                    <p><strong>Customer:</strong> ${order.customer.name}</p>
                    <p><strong>Phone:</strong> ${order.customer.phone}</p>
                    <p><strong>Address:</strong> ${order.customer.address}, ${order.customer.city}</p>
                </div>
                <div class="order-actions">
                    <select class="status-select" data-order-id="${order.id}">
                        <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                        <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
                        <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                    <button class="save-btn" data-order-id="${order.id}">Save</button>
                </div>
            `;
            
            ordersList.appendChild(orderItem);
        });
        
        // Add event listeners to save buttons
        document.querySelectorAll('.save-btn').forEach(button => {
            button.addEventListener('click', function() {
                const orderId = parseInt(this.getAttribute('data-order-id'));
                const select = document.querySelector(`.status-select[data-order-id="${orderId}"]`);
                const newStatus = select.value;
                
                const order = orders.find(o => o.id === orderId);
                if (order) {
                    order.status = newStatus;
                    localStorage.setItem('orders', JSON.stringify(orders));
                    renderOrders(filter);
                    showNotification('Order status updated');
                }
            });
        });
    }

    // Show notification
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 3000);
    }

    // Event listeners
    cartIcon.addEventListener('click', function() {
        renderCartItems();
        cartModal.style.display = 'flex';
    });

    closeCart.addEventListener('click', function() {
        cartModal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            cartModal.style.display = 'none';
        }
        if (event.target === buyModal) {
            buyModal.style.display = 'none';
        }
        if (event.target === checkoutModal) {
            checkoutModal.style.display = 'none';
        }
    });

    closeBuy.addEventListener('click', function() {
        buyModal.style.display = 'none';
    });

    closeCheckout.addEventListener('click', function() {
        checkoutModal.style.display = 'none';
    });

    // Product filter buttons
    productFilters.forEach(button => {
        button.addEventListener('click', function() {
            productFilters.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            renderProducts(filter);
        });
    });

    // Order filter buttons
    orderFilters.forEach(button => {
        button.addEventListener('click', function() {
            orderFilters.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const status = this.getAttribute('data-status');
            renderOrders(status);
        });
    });

    // Buy form submission
    buyForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const productId = parseInt(document.getElementById('selectedProduct').value);
        const quantity = 1; // Single product purchase
        
        const orderDetails = {
            name: 'Customer', // For single product purchase, we don't collect name
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value
        };
        
        placeOrder(productId, quantity, orderDetails);
    });

    // Checkout button in cart
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            showNotification('Your cart is empty');
            return;
        }
        
        // Render checkout items
        checkoutItems.innerHTML = '';
        cart.forEach(item => {
            const checkoutItem = document.createElement('div');
            checkoutItem.className = 'checkout-item';
            checkoutItem.innerHTML = `
                <span>${item.name} x ${item.quantity}</span>
                <span>Rs. ${(item.price * item.quantity).toLocaleString()}</span>
            `;
            checkoutItems.appendChild(checkoutItem);
        });
        
        // Update checkout total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        checkoutTotal.textContent = `Rs. ${total.toLocaleString()}`;
        
        // Show checkout modal
        checkoutModal.style.display = 'block';
    });

    // Checkout form submission
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const orderDetails = {
            name: document.getElementById('checkout-name').value,
            phone: document.getElementById('checkout-phone').value,
            address: document.getElementById('checkout-address').value,
            city: document.getElementById('checkout-city').value
        };
        
        placeCartOrder(orderDetails);
    });

    // Contact form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // In a real app, you would send this data to a server
        console.log('Contact form submitted:', { name, email, message });
        
        showNotification('Thank you for your message! We will contact you soon.');
        contactForm.reset();
    });

    // Slider navigation
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    prevBtn.addEventListener('click', function() {
        sliderContainer.scrollBy({ left: -200, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', function() {
        sliderContainer.scrollBy({ left: 200, behavior: 'smooth' });
    });

    // Initialize the app
    init();
});