document.addEventListener('DOMContentLoaded', () => {
    
    // --- LÓGICA DE AÑADIR AL CARRITO (Página products.html) ---
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productId = event.target.getAttribute('data-id');

            // 1. Guardar el ID del producto en localStorage
            let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
            cartItems.push(productId);
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
            
            alert(`¡Producto añadido! Redirigiendo al carrito...`);

            // Redirige al carrito
            window.location.href = 'cart.html';
        });
    });

    
    // --- LÓGICA DE MOSTRAR EL CARRITO (Página cart.html) ---
    // Solo se ejecuta si estamos en la página del carrito
    if (document.title.includes('Carrito')) {
        displayCartItems();
    }

    function displayCartItems() {
        // Contenedor donde se insertará la lista
        const cartItemsContainer = document.getElementById('cart-items-container');
        let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

        // Vaciar el contenedor primero
        cartItemsContainer.innerHTML = '';
        
        if (cartItems.length === 0) {
            cartItemsContainer.innerHTML = '<p>Tu carrito está vacío.</p>';
        } else {
            // 2. Mapeo simple de ID a nombre para la SIMULACIÓN VISUAL
            const productNames = {
                "cpu-amd-9950": "AMD Ryzen 9 9950X3D",
                "cpu-intel-14900": "Intel Core i9-14900K",
                "gpu-nvid-4080": "NVIDIA GeForce RTX 4080",
                "gpu-nvid-4090": "NVIDIA GeForce RTX 4090",
                "gpu-amd-7900": "AMD Radeon RX 7900 XTX",
                "ssd-crucial-mx500": "Crucial MX500 SATA SSD",
                "ssd-sams-870": "Samsung 870 EVO SATA SSD"
            };

            const list = document.createElement('ul');
            
            // 3. Crear una lista HTML con los productos guardados
            cartItems.forEach(id => {
                const name = productNames[id] || "Producto Desconocido";
                const listItem = document.createElement('li');
                listItem.textContent = `🛒 ${name}`; // Aquí sale el nombre en la lista
                list.appendChild(listItem);
            });
            
            cartItemsContainer.appendChild(list);
            
            // 4. Agregar un botón de "Vaciar Carrito"
            const clearCartBtn = document.createElement('button');
            clearCartBtn.textContent = "Vaciar Carrito";
            clearCartBtn.className = 'cta-button';
            clearCartBtn.onclick = clearCart;
            cartItemsContainer.appendChild(clearCartBtn);
        }
    }

    // Función para vaciar el carrito
    function clearCart() {
        localStorage.removeItem('cartItems');
        displayCartItems();
        alert("Carrito vaciado.");
        // Recargar para actualizar el botón de pago si es necesario
        window.location.reload(); 
    }
});