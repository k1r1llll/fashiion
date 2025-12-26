
        // Массив для хранения товаров в корзине
        let cart = [];
        
        // Функции для работы с модальными окнами товаров
        function openModal(modalId) {
            document.getElementById(modalId).style.display = "block";
            document.body.style.overflow = "hidden";
        }
        
        function closeModal(modalId) {
            document.getElementById(modalId).style.display = "none";
            document.body.style.overflow = "auto";
        }
        
        // Функция добавления товара в корзину
        function addToCart(name, price, image) {
            // Проверяем, есть ли уже такой товар в корзине
            const existingItem = cart.find(item => item.name === name);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    image: image,
                    quantity: 1
                });
            }
            
            // Обновляем счетчик корзины
            updateCartCount();
            
            // Обновляем содержимое корзины
            updateCartModal();
            
            // Открываем корзину
            openCartModal();
            
            // Анимация добавления
            const btn = event.target;
            btn.textContent = 'Добавлено!';
            btn.style.backgroundColor = '#2ecc71';
            setTimeout(() => {
                btn.textContent = 'В корзину';
                btn.style.backgroundColor = 'var(--accent)';
            }, 1000);
        }
        
        // Функция удаления товара из корзины
        function removeFromCart(index) {
            cart.splice(index, 1);
            updateCartCount();
            updateCartModal();
        }
        
        // Функция обновления счетчика корзины
        function updateCartCount() {
            const count = cart.reduce((total, item) => total + item.quantity, 0);
            document.querySelector('.cart-count').textContent = count;
            
            // Сохраняем корзину в localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
        }
        
        // Функция обновления содержимого корзины
        function updateCartModal() {
            const cartItems = document.getElementById('cart-items');
            const cartTotal = document.getElementById('cart-total');
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<div class="cart-empty">Ваша корзина пуста</div>';
                cartTotal.textContent = '0 ₽';
                return;
            }
            
            // Очищаем содержимое
            cartItems.innerHTML = '';
            
            // Добавляем товары
            let total = 0;
            
            cart.forEach((item, index) => {
                total += item.price * item.quantity;
                
                const itemElement = document.createElement('div');
                itemElement.className = 'cart-item';
                itemElement.innerHTML = `
                    <div class="cart-item-image" style="background-image: url('${item.image}')"></div>
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <p class="cart-item-price">${item.price.toLocaleString()} ₽ × ${item.quantity} = ${(item.price * item.quantity).toLocaleString()} ₽</p>
                        <p class="cart-item-remove" onclick="removeFromCart(${index})">Удалить</p>
                    </div>
                `;
                
                cartItems.appendChild(itemElement);
            });
            
            // Обновляем итоговую сумму
            cartTotal.textContent = total.toLocaleString() + ' ₽';
        }
        
        // Функция открытия корзины
        function openCartModal() {
            document.getElementById('cart-modal').style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
        
        // Функция закрытия корзины
        function closeCartModal() {
            document.getElementById('cart-modal').style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        
        // Загрузка корзины из localStorage при загрузке страницы
        document.addEventListener('DOMContentLoaded', () => {
            const savedCart = localStorage.getItem('cart');
            if (savedCart) {
                cart = JSON.parse(savedCart);
                updateCartCount();
            }
        });
        
        // Закрытие модальных окон при клике вне их области
        window.onclick = function(event) {
            if (event.target.className === 'product-modal') {
                event.target.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            if (event.target === document.getElementById('cart-modal')) {
                closeCartModal();
            }
        }
