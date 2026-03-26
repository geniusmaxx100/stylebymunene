// script.js for stylebymunene

// Product data with 8 fashion dresses
const products = [
    { id: 1, name: 'Casual Summer Dress', category: 'ready-to-wear', price: 29.99 },
    { id: 2, name: 'Elegant Evening Dress', category: 'ready-to-wear', price: 49.99 },
    { id: 3, name: 'Trendy Midi Dress', category: 'ready-to-wear', price: 39.99 },
    { id: 4, name: 'Classic Little Black Dress', category: 'ready-to-wear', price: 59.99 },
    { id: 5, name: 'Boho Maxi Dress', category: 'long dress', price: 69.99 },
    { id: 6, name: 'Chic Floral Long Dress', category: 'long dress', price: 79.99 },
    { id: 7, name: 'Summer Beach Long Dress', category: 'long dress', price: 65.99 },
    { id: 8, name: 'Elegant Formal Long Dress', category: 'long dress', price: 89.99 }
];

// Shopping cart functionality
let cart = [];

// Function to add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }
    updateLocalStorage();
}

// Function to remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateLocalStorage();
}

// Function to update product quantity in cart
function updateCartQuantity(productId, quantity) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity = quantity;
    }
    updateLocalStorage();
}

// Function for filtering products
function filterProducts(category) {
    return products.filter(p => p.category === category);
}

// LocalStorage management
function updateLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Function to place an order
function placeOrder() {
    const totalAmount = calculateTotal();
    const tax = totalAmount * 0.1;
    const finalAmount = totalAmount + tax;
    // Logic to process order goes here
    console.log(`Order placed. Total amount (including tax): $${finalAmount.toFixed(2)}`);
}

// Function to calculate total amount
function calculateTotal() {
    return cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
}

// Load cart from localStorage on startup
function loadCart() {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = storedCart;
}

// Initialize cart on page load
window.onload = loadCart;