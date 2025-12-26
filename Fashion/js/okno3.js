
        let cart = [];
        
        // Открытие модального окна товара
        function openModal(modalId) {
            document.getElementById(modalId).style.display = 'block';
        }
        
        // Закрытие модального окна товара
        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }
        
        // Открытие корзины
        function openCartModal() {
            document.getElementById('cartModal').style.display = 'block';
            updateCartDisplay();
        }
        
        // Закрытие корзины
        function closeCartModal() {
            document.getElementById('cartModal').style.display = 'none';
        }
        
        // Добавление товара в корзину
        function addToCart(name, price, image) {
            cart.push({ name, price, image });
            updateCartCount();
            updateCartDisplay();
            
            // Анимация добавления
            const btn = event.target;
            btn.textContent = 'Добавлено!';
            btn.style.backgroundColor = '#2ecc71';
            setTimeout(() => {
                btn.textContent = 'В корзину';
                btn.style.backgroundColor = 'var(--accent)';
            }, 1000);
        }
        
        // Удаление товара из корзины
        function removeFromCart(index) {
            cart.splice(index, 1);
            updateCartCount();
            updateCartDisplay();
        }
        
        // Обновление счетчика корзины
        function updateCartCount() {
            document.querySelector('.cart-count').textContent = cart.length;
        }
        
        // Обновление отображения корзины
        function updateCartDisplay() {
            const cartItems = document.getElementById('cartItems');
            const cartTotal = document.getElementById('cartTotal');
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<div class="cart-empty">Ваша корзина пуста</div>';
                cartTotal.textContent = '0 ₽';
                return;
            }
            
            let itemsHTML = '';
            let total = 0;
            
            cart.forEach((item, index) => {
                itemsHTML += `
                    <div class="cart-item">
                        <div class="cart-item-image" style="background-image: url('${item.image}')"></div>
                        <div class="cart-item-details">
                            <h4 class="cart-item-title">${item.name}</h4>
                            <p class="cart-item-price">${item.price.toLocaleString()} ₽</p>
                            <p class="cart-item-remove" onclick="removeFromCart(${index})">Удалить</p>
                        </div>
                    </div>
                `;
                total += item.price;
            });
            
            cartItems.innerHTML = itemsHTML;
            cartTotal.textContent = total.toLocaleString() + ' ₽';
        }
        
        // Оформление заказа
        function checkout() {
            if (cart.length === 0) {
                alert('Ваша корзина пуста!');
                return;
            }
            
            alert(`Заказ оформлен! Сумма: ${cart.reduce((sum, item) => sum + item.price, 0).toLocaleString()} ₽`);
            cart = [];
            updateCartCount();
            updateCartDisplay();
            closeCartModal();
        }
        
        // Закрытие модальных окон при клике вне их
        window.onclick = function(event) {
            // Закрытие модальных окон товаров
            document.querySelectorAll('.product-modal').forEach(modal => {
                if (event.target == modal) {
                    modal.style.display = 'none';
                }
            });
            
            // Закрытие корзины
            if (event.target == document.getElementById('cartModal')) {
                closeCartModal();
            }
        }
    