
        // Инициализация корзины
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        // Добавление товара в корзину
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const product = {
                    id: this.dataset.id,
                    name: this.dataset.name,
                    price: parseInt(this.dataset.price),
                    quantity: 1
                };
                
                // Проверяем, есть ли товар уже в корзине
                const existingItem = cart.find(item => item.id === product.id);
                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    cart.push(product);
                }
                
                // Сохраняем в localStorage
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartDisplay();
            });
        });
        
        // Обновление отображения корзины
        function updateCartDisplay() {
            const cartItems = document.getElementById('cart-items');
            cartItems.innerHTML = '';
            
            cart.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.innerHTML = `
                    <p>${item.name} - ${item.price} ₽ × ${item.quantity}</p>
                `;
                cartItems.appendChild(itemElement);
            });
        }
        
        // Переход к оформлению заказа
        document.getElementById('checkout-btn').addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Корзина пуста!');
                return;
            }
            window.location.href = 'checkout.html';
        });
        
        // Инициализация при загрузке
        updateCartDisplay();
    