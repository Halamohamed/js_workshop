// main.js

// 1. Initialize State
let cart = [];

// 2. Select DOM Elements
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const cartCount = document.getElementById('cart-count');
const categoryFilters = document.querySelectorAll('.category-filter');

// 3. Render Products Function
function renderProducts(productsToRender) {
    // TODO: Clear productGrid
    productGrid.innerHTML = "";
    // TODO: Loop through productsToRender
    // TODO: Generate HTML for each product card
    // TODO: Append to productGrid
    productsToRender.forEach(product => {
        const card = ` <div class ="product-card">
                             <div class="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-2 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/10 hover:border-blue-400">
            <!-- Image Container -->
            <div class="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-slate-100">
                <img src="${product.image}" alt="${product.name}" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110">
                <!-- Add to Cart Overlay -->
                <button onclick="addToCart(${product.id})" class="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-slate-900 shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-blue-600 hover:text-white scale-0 group-hover:scale-100">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-7-7v14"/></svg>
                </button>
            </div>
            <!-- Info -->
            <div class="flex flex-1 flex-col p-4">
                <span class="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-1">${product.category}</span>
                <h3 class="text-sm font-bold text-slate-900 line-clamp-1">${product.name}</h3>
                <p class="mt-1 text-[11px] font-medium text-slate-500 line-clamp-2 leading-relaxed">${product.description}</p>
                <div class="mt-auto pt-4 flex items-center justify-between">
                    <span class="text-lg font-black text-slate-900">${product.price}</span>
                </div>
            </div></div>
        </div>`
        productGrid.innerHTML += card;
    });

}

// 4. Add to Cart Function
function addToCart(productId) {
    // TODO: Find product by id
    // TODO: Add to cart array
    // TODO: Update cart count UI
    // TODO: Save to localStorage
    const product = products.find(p => p.id === productId);
    if(!product) return;
    cart.push(product);
    updateCartCount()
    localStorage.setItem("cart", JSON.stringify(cart));

    showToast(`${product.name} added to cart!`);
}

// 5. Update Cart Count UI
function updateCartCount() {
    // TODO: Set textContent of cartCount
    cartCount.textContent = cart.length;
    // TODO: Show/hide cartCount based on items
    if(cart.length > 0){
        cartCount.style.display = "inline-block";
    } else {
        cartCount.style.display = "none";
    }

}

// 6. Event Listeners
// Search
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        // TODO: Filter products by name or description
        const query = e.target.value.toLowerCase();
        const filtered = products.filter( p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));
        renderProducts(filtered);
    });
}

// Category Filters
categoryFilters.forEach(filter => {
    filter.addEventListener('change', () => {
        // TODO: Collect active categories
        const activeCategories = [...categoryFilters].filter(f => f.checked).map(f => f.value);

        // TODO: Filter products and re-render
        let filteredProducts;
        let allProducts =activeCategories.values().filter(f => f.value === "All Products");
        if(activeCategories.length === 0 ){
            filteredProducts = products;
        }else if(activeCategories.includes(allProducts) ){
            filteredProducts = products;
        }else {
            filteredProducts = products.filter(p => activeCategories.includes(p.category));
        }
        renderProducts(filteredProducts);
    });
});

// 7. Initial Load
document.addEventListener('DOMContentLoaded', () => {
    // TODO: Load cart from localStorage
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    if(savedCart){
        cart = savedCart;
    }
    // TODO: Update cart count UI
    updateCartCount()
    // TODO: Render all products initially
    renderProducts(products);
});

function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "fixed bottom-5 right-5 bg-gray-800 text-white px-4 py-2 rounded-md shadow-lg opacity-90 transition-opacity";
    toast.textContent = message;

    document.body.appendChild(toast);
    setTimeout(() => {
        toast.classList.add("opacity-0");
    }, 1500);

    setTimeout(() => {
        toast.remove()
    }, 2000);
}