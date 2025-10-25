// ============================================
// DATOS DE PRODUCTOS
// ============================================
const products = [
    {
        id: 1,
        name: "Laptop Gaming Pro",
        category: "electronics",
        price: 6999.99,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop"
    },
    {
        id: 2,
        name: "Smartphone X12",
        category: "electronics",
        price: 5499.99,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop"
    },
    {
        id: 3,
        name: "Auriculares Bluetooth",
        category: "accessories",
        price: 1149.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"
    },
    {
        id: 4,
        name: "Teclado Mecánico RGB",
        category: "accessories",
        price: 699.99,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop"
    },
    {
        id: 5,
        name: "Monitor 4K 27 pulgadas",
        category: "electronics",
        price: 3499.99,
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop"
    },
    {
        id: 6,
        name: "Mouse Gamer Pro",
        category: "accessories",
        price: 459.99,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop"
    },
    {
        id: 7,
        name: "Tablet 10 pulgadas",
        category: "electronics",
        price: 2549.99,
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=300&fit=crop"
    },
    {
        id: 8,
        name: "Webcam HD Pro",
        category: "accessories",
        price: 619.99,
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=300&fit=crop"
    }
];

// ============================================
// VARIABLES GLOBALES
// ============================================
let cart = [];
let currentUser = null;

// ============================================
// EVENTO: CARGA DE LA PÁGINA
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Configurar evento del formulario de login
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Renderizar productos iniciales
    renderProducts(products);
});

// ============================================
// ESTRUCTURA 1: IF - VALIDACIÓN DE LOGIN
// ============================================
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    
    // IF para validar credenciales
    if (username === 'alumno' && password === '2025') {
        currentUser = username;
        errorMessage.style.display = 'none';
        
        // Ocultar pantalla de login y mostrar tienda
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('storeContainer').style.display = 'block';
        
        // Mensaje de bienvenida
        alert('¡Bienvenido a TechStore, ' + username + '!');
    } else {
        errorMessage.style.display = 'block';
    }
}

// ============================================
// ESTRUCTURA 2: FOR - RENDERIZAR PRODUCTOS
// ============================================
function renderProducts(productsToRender) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    // FOR para iterar sobre cada producto
    for (let i = 0; i < productsToRender.length; i++) {
        const product = productsToRender[i];
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category === 'electronics' ? 'Electrónicos' : 'Accesorios'}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">Q${product.price.toFixed(2)}</div>
                <div class="quantity-selector">
                    <button type="button" onclick="decreaseQuantity(${product.id})">-</button>
                    <input type="number" id="qty-${product.id}" value="1" min="1" max="10" readonly>
                    <button type="button" onclick="increaseQuantity(${product.id})">+</button>
                </div>
                <button class="btn-add-cart" onclick="addToCart(${product.id})">
                    Agregar al Carrito
                </button>
            </div>
        `;
        
        grid.appendChild(productCard);
    }
}

// ============================================
// FUNCIONES DE CANTIDAD (BOTONES)
// ============================================
function increaseQuantity(productId) {
    const qtyInput = document.getElementById(`qty-${productId}`);
    let currentQty = parseInt(qtyInput.value);
    
    if (currentQty < 10) {
        qtyInput.value = currentQty + 1;
    }
}

function decreaseQuantity(productId) {
    const qtyInput = document.getElementById(`qty-${productId}`);
    let currentQty = parseInt(qtyInput.value);
    
    if (currentQty > 1) {
        qtyInput.value = currentQty - 1;
    }
}

// ============================================
// AGREGAR PRODUCTO AL CARRITO
// ============================================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const quantity = parseInt(document.getElementById(`qty-${productId}`).value);
    
    // Verificar si el producto ya existe en el carrito
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    updateCartCount();
    
    // Resetear cantidad a 1
    document.getElementById(`qty-${productId}`).value = 1;
    
    // Mensaje de confirmación
    alert(`${product.name} agregado al carrito (${quantity} unidad${quantity > 1 ? 'es' : ''})`);
}

// ============================================
// ACTUALIZAR CONTADOR DEL CARRITO
// ============================================
function updateCartCount() {
    let totalItems = 0;
    
    // Sumar todas las cantidades
    for (let i = 0; i < cart.length; i++) {
        totalItems += cart[i].quantity;
    }
    
    document.getElementById('cartCount').textContent = totalItems;
}

// ============================================
// CALCULAR TOTAL DEL CARRITO
// ============================================
function calculateTotal() {
    let total = 0;
    
    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].quantity;
    }
    
    return total;
}

// ============================================
// ABRIR MODAL DEL CARRITO
// ============================================
function openCart() {
    const modal = document.getElementById('cartModal');
    const cartItemsContainer = document.getElementById('cartItems');
    
    modal.style.display = 'flex';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart">Tu carrito está vacío</div>';
    } else {
        cartItemsContainer.innerHTML = '';
        
        // Mostrar cada item del carrito
        for (let i = 0; i < cart.length; i++) {
            const item = cart[i];
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">Q${item.price.toFixed(2)} x ${item.quantity}</div>
                    <div>Subtotal: Q${(item.price * item.quantity).toFixed(2)}</div>
                </div>
                <button class="btn-remove" onclick="removeFromCart(${item.id})">Eliminar</button>
            `;
            cartItemsContainer.appendChild(itemElement);
        }
    }
    
    // Actualizar total
    document.getElementById('cartTotal').textContent = 'Q' + calculateTotal().toFixed(2);
}

// ============================================
// CERRAR MODAL DEL CARRITO
// ============================================
function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

// ============================================
// ELIMINAR PRODUCTO DEL CARRITO
// ============================================
function removeFromCart(productId) {
    // Filtrar el carrito para eliminar el producto
    const index = cart.findIndex(item => item.id === productId);
    
    if (index !== -1) {
        cart.splice(index, 1);
        updateCartCount();
        openCart(); // Actualizar vista del carrito
    }
}

// ============================================
// PROCESAR PAGO (CHECKOUT)
// ============================================
function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    const total = calculateTotal();
    let message = '¡Gracias por tu compra!\n\n';
    message += 'Resumen de tu pedido:\n';
    message += '------------------------\n';
    
    for (let i = 0; i < cart.length; i++) {
        const item = cart[i];
        message += `${item.name} x${item.quantity} - Q${(item.price * item.quantity).toFixed(2)}\n`;
    }
    
    message += '------------------------\n';
    message += `TOTAL: Q${total.toFixed(2)}\n\n`;
    message += 'Tu pedido será procesado en breve.';
    
    alert(message);
    
    // Vaciar carrito
    cart = [];
    updateCartCount();
    closeCart();
}

// ============================================
// ESTRUCTURA 3: SWITCH/CASE - APLICAR FILTROS
// ============================================
function applyFilters() {
    let filteredProducts = [...products];
    
    // Filtros por categoría (checkboxes)
    const electronicsChecked = document.getElementById('filterElectronics').checked;
    const accessoriesChecked = document.getElementById('filterAccessories').checked;
    
    // IF para filtros de categoría
    if (electronicsChecked || accessoriesChecked) {
        filteredProducts = filteredProducts.filter(product => {
            if (electronicsChecked && product.category === 'electronics') return true;
            if (accessoriesChecked && product.category === 'accessories') return true;
            return false;
        });
    }
    
    // Filtros por precio (radio buttons)
    const priceRange = document.querySelector('input[name="priceRange"]:checked').value;
    
    // SWITCH para filtros de precio
    switch(priceRange) {
        case 'low':
            filteredProducts = filteredProducts.filter(product => product.price < 4000);
            break;
        case 'high':
            filteredProducts = filteredProducts.filter(product => product.price >= 4000);
            break;
        case 'all':
        default:
            // No filtrar por precio
            break;
    }
    
    // Ordenamiento
    const sortOrder = document.getElementById('sortOrder').value;
    
    switch(sortOrder) {
        case 'priceAsc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'priceDesc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            // Orden por defecto
            break;
    }
    
    renderProducts(filteredProducts);
}

// ============================================
// CERRAR SESIÓN
// ============================================
function logout() {
    const confirmLogout = confirm('¿Estás seguro que deseas cerrar sesión?');
    
    if (confirmLogout) {
        currentUser = null;
        cart = [];
        updateCartCount();
        
        document.getElementById('storeContainer').style.display = 'none';
        document.getElementById('loginScreen').style.display = 'flex';
        
        // Limpiar formulario
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
    }
}