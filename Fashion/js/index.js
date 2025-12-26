
    // Массив для хранения товаров в корзине
    let cart = [];
    
    // Переменные для управления авторизацией
    let currentUser = null;
    let verificationCode = '';
    let userEmail = '';
    let countdownTimer = null;
    let countdownSeconds = 60;
    
    // Замените этот URL на ваш реальный Formsprree endpoint
    const FORMSPRREE_ENDPOINT = 'https://formspree.io/f/mdaonpja';
    
    // Функции для работы с модальными окнами товаров
    function openModal(modalId) {
        document.getElementById(modalId).style.display = "block";
        document.body.style.overflow = "hidden";
    }
    
    function closeModal(modalId) {
        document.getElementById(modalId).style.display = "none";
        document.body.style.overflow = "auto";
    }
    
    // Функции для работы с модальным окном авторизации
    function openAuthModal() {
        document.getElementById('auth-modal').style.display = "block";
        document.body.style.overflow = "hidden";
        
        // Если пользователь авторизован, показываем информацию о нем
        if (currentUser) {
            showUserInfo();
        } else {
            showEmailForm();
        }
    }
    
    function closeAuthModal() {
        document.getElementById('auth-modal').style.display = "none";
        document.body.style.overflow = "auto";
        clearMessage();
    }
    
    function showEmailForm() {
        document.getElementById('email-form').style.display = 'flex';
        document.getElementById('code-form').style.display = 'none';
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('user-info-container').style.display = 'none';
        document.getElementById('auth-title').textContent = 'Вход в аккаунт';
        clearMessage();
        clearCodeInputs();
        stopTimer();
    }
    
    function showCodeForm() {
        document.getElementById('email-form').style.display = 'none';
        document.getElementById('code-form').style.display = 'flex';
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('user-info-container').style.display = 'none';
        document.getElementById('auth-title').textContent = 'Подтверждение email';
        document.getElementById('user-email-display').textContent = userEmail;
        clearMessage();
        startTimer();
    }
    
    function showRegisterForm() {
        document.getElementById('email-form').style.display = 'none';
        document.getElementById('code-form').style.display = 'none';
        document.getElementById('register-form').style.display = 'flex';
        document.getElementById('user-info-container').style.display = 'none';
        document.getElementById('auth-title').textContent = 'Регистрация';
        clearMessage();
    }
    
    function showUserInfo() {
        document.getElementById('email-form').style.display = 'none';
        document.getElementById('code-form').style.display = 'none';
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('user-info-container').style.display = 'block';
        document.getElementById('auth-title').textContent = 'Мой профиль';
        
        // Заполняем информацию о пользователе
        document.getElementById('user-display-name').textContent = currentUser.name;
        document.getElementById('user-email').textContent = currentUser.email;
        document.getElementById('user-avatar').textContent = currentUser.name.charAt(0).toUpperCase();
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
    
    // Функции для работы с авторизацией через код
    function sendVerificationCode(email) {
        // Генерируем случайный 6-значный код
        verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
        userEmail = email;
        
        // В реальном приложении здесь был бы запрос к серверу
        // Для демонстрации показываем код в сообщении
        showMessage(`Код подтверждения: ${verificationCode} (в реальном приложении будет отправлен на email)`, 'info');
        
        // В реальном приложении используйте Formsprree для отправки email:
        
        const formData = new FormData();
        formData.append('email', email);
        formData.append('code', verificationCode);
        formData.append('subject', 'Код подтверждения для Fashion Store');
        formData.append('message', `Ваш код подтверждения: ${verificationCode}`);
        
        fetch(FORMSPRREE_ENDPOINT, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                showCodeForm();
                showMessage('Код подтверждения отправлен на ваш email', 'success');
            } else {
                showMessage('Ошибка при отправке кода', 'error');
            }
        })
        .catch(error => {
            showMessage('Ошибка при отправке кода', 'error');
        });
        
        
        // Для демонстрации сразу переходим к форме ввода кода
        setTimeout(() => {
            showCodeForm();
        }, 1500);
        
        return true;
    }
    
    function verifyCode() {
        const codeInputs = document.querySelectorAll('.code-input');
        let enteredCode = '';
        
        codeInputs.forEach(input => {
            enteredCode += input.value;
        });
        
        if (enteredCode.length !== 6) {
            showMessage('Введите все 6 цифр кода', 'error');
            return false;
        }
        
        if (enteredCode === verificationCode) {
            // Код верный, выполняем вход
            login(userEmail);
            return true;
        } else {
            showMessage('Неверный код подтверждения', 'error');
            return false;
        }
    }
    
    function login(email) {
        // В реальном приложении здесь был бы запрос к серверу
        // Для демонстрации просто создаем пользователя
        currentUser = {
            name: email.split('@')[0],
            email: email
        };
        
        // Сохраняем данные в localStorage
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Обновляем интерфейс
        showUserInfo();
        updateProfileIcon();
        
        // Показываем уведомление
        showMessage('Вы успешно вошли в систему!', 'success');
        
        // Закрываем модальное окно через 2 секунды
        setTimeout(() => {
            closeAuthModal();
        }, 2000);
    }
    
    function register(name, email) {
        // В реальном приложении здесь был бы запрос к серверу
        currentUser = {
            name: name,
            email: email
        };
        
        // Сохраняем данные в localStorage
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Обновляем интерфейс
        showUserInfo();
        updateProfileIcon();
        
        // Показываем уведомление
        showMessage('Регистрация прошла успешно!', 'success');
        
        // Закрываем модальное окно через 2 секунды
        setTimeout(() => {
            closeAuthModal();
        }, 2000);
    }
    
    function logout() {
        currentUser = null;
        localStorage.removeItem('currentUser');
        showEmailForm();
        updateProfileIcon();
        showMessage('Вы вышли из системы', 'info');
    }
    
    function updateProfileIcon() {
        const profileIcon = document.querySelector('.profile-icon');
        if (currentUser) {
            // Можно заменить иконку на аватар пользователя
            profileIcon.innerHTML = `
                <div class="user-avatar" style="width: 24px; height: 24px; font-size: 14px;">
                    ${currentUser.name.charAt(0).toUpperCase()}
                </div>
            `;
        } else {
            profileIcon.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
            `;
        }
    }
    
    // Функции для работы с кодом подтверждения
    function moveToNext(input) {
        const index = parseInt(input.dataset.index);
        const value = input.value;
        
        // Если введена цифра и есть следующее поле
        if (value && index < 5) {
            const nextInput = document.querySelector(`.code-input[data-index="${index + 1}"]`);
            nextInput.focus();
        }
        
        // Если нажата backspace и поле пустое
        if (!value && index > 0) {
            const prevInput = document.querySelector(`.code-input[data-index="${index - 1}"]`);
            prevInput.focus();
        }
        
        // Автоподтверждение при вводе последней цифры
        if (value && index === 5) {
            // Автоматически проверяем код
            setTimeout(() => {
                verifyCode();
            }, 300);
        }
    }
    
    function clearCodeInputs() {
        const codeInputs = document.querySelectorAll('.code-input');
        codeInputs.forEach(input => {
            input.value = '';
        });
    }
    
    function startTimer() {
        countdownSeconds = 60;
        const countdownElement = document.getElementById('countdown');
        const resendBtn = document.getElementById('resend-btn');
        
        resendBtn.disabled = true;
        
        countdownTimer = setInterval(() => {
            countdownSeconds--;
            countdownElement.textContent = countdownSeconds;
            
            if (countdownSeconds <= 0) {
                stopTimer();
                resendBtn.disabled = false;
                countdownElement.textContent = '0';
                document.getElementById('timer').style.display = 'none';
            }
        }, 1000);
    }
    
    function stopTimer() {
        if (countdownTimer) {
            clearInterval(countdownTimer);
            countdownTimer = null;
        }
    }
    
    function resendCode() {
        if (userEmail) {
            sendVerificationCode(userEmail);
            startTimer();
            document.getElementById('timer').style.display = 'block';
            clearCodeInputs();
            showMessage('Новый код отправлен', 'info');
        }
    }
    
    // Функции для работы с сообщениями
    function showMessage(text, type) {
        const messageDiv = document.getElementById('auth-message');
        messageDiv.innerHTML = `<div class="message ${type}">${text}</div>`;
    }
    
    function clearMessage() {
        const messageDiv = document.getElementById('auth-message');
        messageDiv.innerHTML = '';
    }
    
    // Загрузка данных при загрузке страницы
    document.addEventListener('DOMContentLoaded', () => {
        // Загружаем корзину
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
            updateCartCount();
        }
        
        // Загружаем данные пользователя
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            currentUser = JSON.parse(savedUser);
            updateProfileIcon();
        }
        
        // Обработчики форм
        document.getElementById('email-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            
            // Простая валидация
            if (!email) {
                showMessage('Пожалуйста, введите email', 'error');
                return;
            }
            
            // Проверяем формат email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage('Пожалуйста, введите корректный email', 'error');
                return;
            }
            
            // Отправляем код подтверждения
            const sendBtn = document.getElementById('send-code-btn');
            sendBtn.textContent = 'Отправка...';
            sendBtn.disabled = true;
            
            setTimeout(() => {
                if (sendVerificationCode(email)) {
                    sendBtn.textContent = 'Код отправлен';
                } else {
                    sendBtn.textContent = 'Отправить код';
                    sendBtn.disabled = false;
                }
            }, 1000);
        });
        
        document.getElementById('code-form').addEventListener('submit', function(e) {
            e.preventDefault();
            verifyCode();
        });
        
        document.getElementById('register-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            
            // Простая валидация
            if (!name || !email) {
                showMessage('Пожалуйста, заполните все поля', 'error');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage('Пожалуйста, введите корректный email', 'error');
                return;
            }
            
            register(name, email);
        });
        
        // Обработка ввода кода с клавиатуры
        document.querySelectorAll('.code-input').forEach(input => {
            input.addEventListener('keydown', function(e) {
                // Разрешаем только цифры и управляющие клавиши
                if (!/[0-9]|Backspace|Delete|ArrowLeft|ArrowRight|Tab/.test(e.key)) {
                    e.preventDefault();
                }
            });
            
            input.addEventListener('paste', function(e) {
                e.preventDefault();
                const pastedData = e.clipboardData.getData('text');
                if (/^\d{6}$/.test(pastedData)) {
                    const codeInputs = document.querySelectorAll('.code-input');
                    pastedData.split('').forEach((digit, index) => {
                        if (codeInputs[index]) {
                            codeInputs[index].value = digit;
                        }
                    });
                    // Автоматически проверяем код
                    setTimeout(() => {
                        verifyCode();
                    }, 300);
                }
            });
        });
    });
    
    // Закрытие модальных окон при клике вне их области
    window.onclick = function(event) {
        if (event.target.className === 'product-modal') {
            event.target.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        
        if (event.target === document.getElementById('auth-modal')) {
            closeAuthModal();
        }
        
        if (event.target === document.getElementById('cart-modal')) {
            closeCartModal();
        }
    }
