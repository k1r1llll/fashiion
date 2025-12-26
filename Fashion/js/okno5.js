
        let cart = [];
        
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
        
        // Обработка формы обратной связи через Formsprree
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Показываем загрузку
            const submitBtn = document.getElementById('submit-btn');
            const btnText = document.getElementById('btn-text');
            const btnLoading = document.getElementById('btn-loading');
            const formMessage = document.getElementById('form-message');
            
            btnText.style.display = 'none';
            btnLoading.style.display = 'inline';
            submitBtn.disabled = true;
            
            // Очищаем предыдущие сообщения
            formMessage.innerHTML = '';
            
            // Устанавливаем email для ответа
            const emailInput = document.getElementById('email');
            document.getElementById('form-email').value = emailInput.value;
            
            // Создаем FormData
            const formData = new FormData(this);
            
            // Добавляем дополнительную информацию
            formData.append('_language', 'ru');
            formData.append('source', 'Контакты Fashion Store');
            
            // Отправляем данные через Fetch API
            fetch('https://formspree.io/f/mdaonpja', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    // Успешная отправка
                    formMessage.innerHTML = `
                        <div class="form-message success">
                            <i class="fas fa-check-circle"></i> Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.
                        </div>
                    `;
                    
                    // Очищаем форму
                    this.reset();
                } else {
                    // Ошибка сервера
                    formMessage.innerHTML = `
                        <div class="form-message error">
                            <i class="fas fa-exclamation-circle"></i> Произошла ошибка при отправке. Пожалуйста, попробуйте еще раз.
                        </div>
                    `;
                }
            })
            .catch(error => {
                // Ошибка сети
                formMessage.innerHTML = `
                    <div class="form-message error">
                        <i class="fas fa-exclamation-circle"></i> Ошибка сети. Проверьте подключение к интернету и попробуйте еще раз.
                    </div>
                `;
                console.error('Error:', error);
            })
            .finally(() => {
                // Восстанавливаем кнопку
                btnText.style.display = 'inline';
                btnLoading.style.display = 'none';
                submitBtn.disabled = false;
                
                // Прокручиваем к сообщению
                formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
        });
        
        // Закрытие модальных окон при клике вне их
        window.onclick = function(event) {
            // Закрытие корзины
            if (event.target == document.getElementById('cartModal')) {
                closeCartModal();
            }
        }
  