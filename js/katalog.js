// // filterAndSortScript
// document.addEventListener('DOMContentLoaded', function() {
//     const hotelList = document.getElementById('hotelList');
//     const hotels = Array.from(hotelList.querySelectorAll('.hotel-card'));
//     const searchInput = document.getElementById('searchInput');
//     const sortOrder = document.getElementById('sortOrder');
//     const resultsCount = document.getElementById('resultsCount');
//     const budgetSlider = document.getElementById('budget');
//     const budgetValue = document.getElementById('budgetValue');
//     const searchButton = document.getElementById('searchButton');
    
//     // Update budget value display
//     budgetSlider.addEventListener('input', function() {
//         budgetValue.textContent = `${this.value} ₽`;
//     });
    
//     // Filter and sort function
//     function filterAndSortHotels() {
//         const searchTerm = searchInput.value.toLowerCase();
//         const maxBudget = parseInt(budgetSlider.value);
//         const selectedSort = sortOrder.value;
        
//         // Get filter values
//         const typeFilters = Array.from(document.querySelectorAll('input[id^="filter-hotel"], input[id^="filter-apartment"], input[id^="filter-villa"], input[id^="filter-hostel"]'))
//             .filter(checkbox => checkbox.checked)
//             .map(checkbox => checkbox.id.replace('filter-', ''));
        
//         const starFilters = Array.from(document.querySelectorAll('input[id^="filter-"][id$="stars"]'))
//             .filter(checkbox => checkbox.checked)
//             .map(checkbox => checkbox.id.replace('filter-', '').replace('stars', ''));
        
//         const mealFilters = Array.from(document.querySelectorAll('input[id^="filter-ai"], input[id^="filter-fb"], input[id^="filter-hb"], input[id^="filter-bb"], input[id^="filter-ro"]'))
//             .filter(checkbox => checkbox.checked)
//             .map(checkbox => checkbox.id.replace('filter-', '').toUpperCase());
        
//         const amenityFilters = Array.from(document.querySelectorAll('input[id^="filter-pool"], input[id^="filter-beach"], input[id^="filter-wifi"], input[id^="filter-spa"], input[id^="filter-gym"]'))
//             .filter(checkbox => checkbox.checked)
//             .map(checkbox => checkbox.id.replace('filter-', ''));
        
//         // Apply filters
//         let filteredHotels = hotels.filter(hotel => {
//             const hotelName = hotel.querySelector('h3').textContent.toLowerCase();
//             const hotelPrice = parseInt(hotel.dataset.price);
//             const hotelType = hotel.dataset.type;
//             const hotelStars = hotel.dataset.stars;
//             const hotelMeal = hotel.dataset.meal;
            
//             // Search term filter
//             if (searchTerm && !hotelName.includes(searchTerm)) {
//                 return false;
//             }
            
//             // Budget filter
//             if (hotelPrice > maxBudget) {
//                 return false;
//             }
            
//             // Type filter (if any selected)
//             if (typeFilters.length > 0 && !typeFilters.includes(hotelType)) {
//                 return false;
//             }
            
//             // Stars filter (if any selected)
//             if (starFilters.length > 0 && !starFilters.includes(hotelStars)) {
//                 return false;
//             }
            
//             // Meal filter (if any selected)
//             if (mealFilters.length > 0 && !mealFilters.includes(hotelMeal)) {
//                 return false;
//             }
            
//             // For amenities, we would need data attributes for each amenity
//             // This is a simplified version assuming all hotels have the selected amenities
            
//             return true;
//         });
        
//         // Sort hotels
//         filteredHotels.sort((a, b) => {
//             const priceA = parseInt(a.dataset.price);
//             const priceB = parseInt(b.dataset.price);
//             const nameA = a.querySelector('h3').textContent;
//             const nameB = b.querySelector('h3').textContent;
//             const ratingA = parseInt(a.dataset.rating);
//             const ratingB = parseInt(b.dataset.rating);
            
//             switch (selectedSort) {
//                 case 'price-asc':
//                     return priceA - priceB;
//                 case 'price-desc':
//                     return priceB - priceA;
//                 case 'name-asc':
//                     return nameA.localeCompare(nameB);
//                 case 'rating-desc':
//                     return ratingB - ratingA;
//                 default:
//                     return 0;
//             }
//         });
        
//         // Update the DOM
//         hotelList.innerHTML = '';
        
//         if (filteredHotels.length === 0) {
//             const noResults = document.createElement('div');
//             noResults.className = 'text-center py-8';
//             noResults.innerHTML = `
//                 <i class="ri-search-line ri-3x text-gray-300 mb-2"></i>
//                 <p class="text-gray-500">По вашему запросу ничего не найдено</p>
//                 <p class="text-gray-500 text-sm mt-1">Попробуйте изменить параметры поиска</p>
//             `;
//             hotelList.appendChild(noResults);
//         } else {
//             filteredHotels.forEach(hotel => {
//                 hotelList.appendChild(hotel);
//             });
//         }
        
//         // Update results count
//         resultsCount.textContent = filteredHotels.length;
//     }
    
//     // Event listeners
//     searchButton.addEventListener('click', filterAndSortHotels);
//     sortOrder.addEventListener('change', filterAndSortHotels);
    
//     // Filter checkboxes
//     const filterCheckboxes = document.querySelectorAll('input[type="checkbox"][id^="filter-"]');
//     filterCheckboxes.forEach(checkbox => {
//         checkbox.addEventListener('change', filterAndSortHotels);
//     });
    
//     // Initialize
//     filterAndSortHotels();
// });

// // modalScript
// document.addEventListener('DOMContentLoaded', function() {
//     // Modal elements
//     const hotelModal = document.getElementById('hotelModal');
//     const cartModal = document.getElementById('cartModal');
//     const authModal = document.getElementById('authModal');
//     const adminModal = document.getElementById('adminModal');
//     const profileModal = document.getElementById('profileModal');
    
//     // Buttons to open modals
//     const loginButton = document.getElementById('loginButton');
//     const cartButton = document.getElementById('cartButton');
//     const profileButton = document.getElementById('profileButton');
    
//     // Buttons to close modals
//     const closeHotelModal = document.getElementById('closeHotelModal');
//     const closeCartModal = document.getElementById('closeCartModal');
//     const closeAuthModal = document.getElementById('closeAuthModal');
//     const closeAdminModal = document.getElementById('closeAdminModal');
//     const closeProfileModal = document.getElementById('closeProfileModal');
//     const backToList = document.getElementById('backToList');
    
//     // Hotel cards
//     const hotelCards = document.querySelectorAll('.hotel-card');
    
//     // Tab buttons
//     const tabButtons = document.querySelectorAll('.tab-button');
    
//     // Open hotel modal when clicking on a hotel card
//     hotelCards.forEach(card => {
//         card.addEventListener('click', function(e) {
//             // Don't open modal if clicking on add to cart button
//             if (e.target.closest('.add-to-cart')) {
//                 return;
//             }
            
//             const hotelId = this.dataset.id;
//             const hotelName = this.dataset.name;
//             const hotelPrice = this.dataset.price;
            
//             document.getElementById('modalHotelName').textContent = hotelName;
//             document.getElementById('modalHotelPrice').textContent = `${parseInt(hotelPrice).toLocaleString('ru-RU')} ₽`;
            
//             // Set data attribute for add to cart button in modal
//             const addToCartModal = document.getElementById('addToCartModal');
//             addToCartModal.dataset.id = hotelId;
//             addToCartModal.dataset.name = hotelName;
//             addToCartModal.dataset.price = hotelPrice;
            
//             hotelModal.classList.remove('hidden');
//         });
//     });
    
//     // Close hotel modal
//     closeHotelModal.addEventListener('click', function() {
//         hotelModal.classList.add('hidden');
//     });
    
//     backToList.addEventListener('click', function() {
//         hotelModal.classList.add('hidden');
//     });
    
//     // Open cart modal
//     cartButton.addEventListener('click', function() {
//         cartModal.classList.remove('hidden');
//     });
    
//     // Close cart modal
//     closeCartModal.addEventListener('click', function() {
//         cartModal.classList.add('hidden');
//     });
    
//     // Open auth modal
//     loginButton.addEventListener('click', function() {
//         authModal.classList.remove('hidden');
//     });
    
//     // Close auth modal
//     closeAuthModal.addEventListener('click', function() {
//         authModal.classList.add('hidden');
//     });
    
//     // Close admin modal
//     closeAdminModal.addEventListener('click', function() {
//         adminModal.classList.add('hidden');
//     });
    
//     // Open profile modal
//     if (profileButton) {
//         profileButton.addEventListener('click', function() {
//             profileModal.classList.remove('hidden');
//         });
//     }
    
//     // Close profile modal
//     closeProfileModal.addEventListener('click', function() {
//         profileModal.classList.add('hidden');
//     });
    
//     // Tab switching
//     tabButtons.forEach(button => {
//         button.addEventListener('click', function() {
//             const tabName = this.dataset.tab;
//             const tabContainer = this.closest('div').parentElement;
            
//             // Update active tab button
//             tabContainer.querySelectorAll('.tab-button').forEach(btn => {
//                 btn.classList.remove('active');
//             });
//             this.classList.add('active');
            
//             // Show selected tab content
//             tabContainer.querySelectorAll('.tab-content').forEach(content => {
//                 content.classList.add('hidden');
//             });
//             tabContainer.querySelector(`#${tabName}Tab`).classList.remove('hidden');
//         });
//     });
    
//     // Close modals when clicking outside
//     window.addEventListener('click', function(e) {
//         if (e.target === hotelModal) {
//             hotelModal.classList.add('hidden');
//         } else if (e.target === cartModal) {
//             cartModal.classList.add('hidden');
//         } else if (e.target === authModal) {
//             authModal.classList.add('hidden');
//         } else if (e.target === adminModal) {
//             adminModal.classList.add('hidden');
//         } else if (e.target === profileModal) {
//             profileModal.classList.add('hidden');
//         }
//     });
// });

// // cartScript
// document.addEventListener('DOMContentLoaded', function() {
//     const cartItems = document.getElementById('cartItems');
//     const cartTotal = document.getElementById('cartTotal');
//     const cartBadge = document.getElementById('cartBadge');
//     const emptyCartMessage = document.getElementById('emptyCartMessage');
//     const checkoutButton = document.getElementById('checkoutButton');
//     const addToCartButtons = document.querySelectorAll('.add-to-cart');
//     const addToCartModal = document.getElementById('addToCartModal');
    
//     // Cart data
//     let cart = [];
    
//     // Add to cart from hotel cards
//     addToCartButtons.forEach(button => {
//         button.addEventListener('click', function(e) {
//             e.stopPropagation(); // Prevent opening hotel modal
            
//             const hotelCard = this.closest('.hotel-card');
//             const hotelId = hotelCard.dataset.id;
//             const hotelName = hotelCard.dataset.name;
//             const hotelPrice = hotelCard.dataset.price;
            
//             addToCart(hotelId, hotelName, hotelPrice);
//         });
//     });
    
//     // Add to cart from hotel modal
//     addToCartModal.addEventListener('click', function() {
//         const hotelId = this.dataset.id;
//         const hotelName = this.dataset.name;
//         const hotelPrice = this.dataset.price;
        
//         addToCart(hotelId, hotelName, hotelPrice);
        
//         // Close hotel modal
//         document.getElementById('hotelModal').classList.add('hidden');
        
//         // Open cart modal
//         document.getElementById('cartModal').classList.remove('hidden');
//     });
    
//     // Add to cart function
//     function addToCart(id, name, price) {
//         // Check if item already in cart
//         const existingItem = cart.find(item => item.id === id);
        
//         if (existingItem) {
//             existingItem.quantity += 1;
//         } else {
//             cart.push({
//                 id: id,
//                 name: name,
//                 price: parseInt(price),
//                 quantity: 1
//             });
//         }
        
//         updateCart();
//     }
    
//     // Remove from cart function
//     function removeFromCart(id) {
//         cart = cart.filter(item => item.id !== id);
//         updateCart();
//     }
    
//     // Update cart UI
//     function updateCart() {
//         // Clear cart items
//         cartItems.innerHTML = '';
        
//         // Show/hide empty cart message
//         if (cart.length === 0) {
//             emptyCartMessage.classList.remove('hidden');
//             checkoutButton.disabled = true;
//             cartBadge.classList.add('hidden');
//         } else {
//             emptyCartMessage.classList.add('hidden');
//             checkoutButton.disabled = false;
//             cartBadge.classList.remove('hidden');
//             cartBadge.textContent = cart.reduce((total, item) => total + item.quantity, 0);
            
//             // Add items to cart
//             cart.forEach(item => {
//                 const cartItem = document.createElement('div');
//                 cartItem.className = 'flex justify-between items-center p-4 bg-gray-50 rounded-lg';
//                 cartItem.innerHTML = `
//                     <div>
//                         <h4 class="font-medium">${item.name}</h4>
//                         <p class="text-sm text-gray-600">7 ночей, 2 взрослых</p>
//                         <div class="flex items-center mt-2">
//                             <button class="decrease-quantity w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center" data-id="${item.id}">
//                                 <i class="ri-subtract-line"></i>
//                             </button>
//                             <span class="mx-2">${item.quantity}</span>
//                             <button class="increase-quantity w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center" data-id="${item.id}">
//                                 <i class="ri-add-line"></i>
//                             </button>
//                         </div>
//                     </div>
//                     <div class="text-right">
//                         <p class="font-medium text-primary">${(item.price * item.quantity).toLocaleString('ru-RU')} ₽</p>
//                         <button class="remove-item text-gray-500 hover:text-red-500 transition mt-2" data-id="${item.id}">
//                             <i class="ri-delete-bin-line"></i>
//                         </button>
//                     </div>
//                 `;
//                 cartItems.appendChild(cartItem);
//             });
            
//             // Add event listeners to cart item buttons
//             document.querySelectorAll('.decrease-quantity').forEach(button => {
//                 button.addEventListener('click', function() {
//                     const id = this.dataset.id;
//                     const item = cart.find(item => item.id === id);
                    
//                     if (item.quantity > 1) {
//                         item.quantity -= 1;
//                     } else {
//                         removeFromCart(id);
//                     }
                    
//                     updateCart();
//                 });
//             });
            
//             document.querySelectorAll('.increase-quantity').forEach(button => {
//                 button.addEventListener('click', function() {
//                     const id = this.dataset.id;
//                     const item = cart.find(item => item.id === id);
                    
//                     item.quantity += 1;
//                     updateCart();
//                 });
//             });
            
//             document.querySelectorAll('.remove-item').forEach(button => {
//                 button.addEventListener('click', function() {
//                     const id = this.dataset.id;
//                     removeFromCart(id);
//                 });
//             });
//         }
        
//         // Update total
//         const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
//         cartTotal.textContent = `${total.toLocaleString('ru-RU')} ₽`;
//     }
    
//     // Initialize cart
//     updateCart();
// });
// // authScript
// document.addEventListener('DOMContentLoaded', function() {
//     const loginButton = document.getElementById('loginButton');
//     const userProfile = document.getElementById('userProfile');
    
//     // Login button click handler
//     loginButton.addEventListener('click', function() {
//         // Здесь можно добавить логику для показа модального окна входа
//         // Для примера просто переключаем видимость
//         loginButton.classList.add('hidden');
//         userProfile.classList.remove('hidden');
//     });
    
//     // Profile button click handler
//     const profileButton = document.getElementById('profileButton');
//     if (profileButton) {
//         profileButton.addEventListener('click', function() {
//             // Здесь можно добавить логику для показа профиля пользователя
//             alert('Профиль пользователя');
//         });
//     }
    
//     // Cart button click handler
//     const cartButton = document.getElementById('cartButton');
//     if (cartButton) {
//         cartButton.addEventListener('click', function() {
//             // Здесь можно добавить логику для показа корзины
//             alert('Корзина покупок');
//         });
//     }
// });

//   // Переключение темы
//   const themeToggle = document.getElementById('themeToggle');
//   const html = document.documentElement;

//   // Проверяем сохранённую тему
//   if (localStorage.getItem('theme') === 'dark') {
//     html.classList.add('dark');
//     themeToggle.innerHTML = '<i class="ri-sun-line ri-lg"></i>';
//   }

//   themeToggle.addEventListener('click', () => {
//     html.classList.toggle('dark');

//     if (html.classList.contains('dark')) {
//       localStorage.setItem('theme', 'dark');
//       themeToggle.innerHTML = '<i class="ri-sun-line ri-lg"></i>';
//     } else {
//       localStorage.setItem('theme', 'light');
//       themeToggle.innerHTML = '<i class="ri-moon-line ri-lg"></i>';
//     }
//   });


//     // Добавляем обработчики для анимации подчеркивания
//     document.querySelectorAll('nav ul li a').forEach(link => {
//         link.addEventListener('mouseenter', function() {
//             this.querySelector('span').classList.add('w-full');
//         });
//         link.addEventListener('mouseleave', function() {
//             this.querySelector('span').classList.remove('w-full');
//         });
//     });

// filterAndSortScript.js
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация корзины
    let cart = [];
    const cartButton = document.getElementById('cartButton');
    const cartBadge = document.getElementById('cartBadge');
    const cartModal = document.getElementById('cartModal');
    const closeCartModal = document.getElementById('closeCartModal');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutButton = document.getElementById('checkoutButton');
    const emptyCartMessage = document.getElementById('emptyCartMessage');
    
    // Модальное окно товара
    const hotelModal = document.getElementById('hotelModal');
    const closeModal = document.getElementById('closeModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalImage = document.getElementById('modalImage');
    const modalLocation = document.getElementById('modalLocation');
    const modalRating = document.getElementById('modalRating');
    const modalType = document.getElementById('modalType');
    const modalMeal = document.getElementById('modalMeal');
    const modalTags = document.getElementById('modalTags');
    const modalDescription = document.getElementById('modalDescription');
    const modalAmenities = document.getElementById('modalAmenities');
    const modalPrice = document.getElementById('modalPrice');
    const modalAddToCart = document.getElementById('modalAddToCart');
    
    // Элементы фильтрации и сортировки
    const hotelList = document.getElementById('hotelList');
    const hotels = Array.from(hotelList.querySelectorAll('.hotel-card'));
    const searchInput = document.getElementById('searchInput');
    const sortOrder = document.getElementById('sortOrder');
    const resultsCount = document.getElementById('resultsCount');
    const budgetSlider = document.getElementById('budget');
    const budgetValue = document.getElementById('budgetValue');
    const searchButton = document.getElementById('searchButton');
    
    // Авторизация
    const loginButton = document.getElementById('loginButton');
    const userProfile = document.getElementById('userProfile');
    const profileButton = document.getElementById('profileButton');
    const authModal = document.createElement('div');
    authModal.id = 'authModal';
    authModal.className = 'fixed inset-0 z-50 hidden overflow-y-auto';
    authModal.innerHTML = `
        <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div class="fixed inset-0 transition-opacity" aria-hidden="true">
                <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                    <div class="sm:flex sm:items-start">
                        <div class="mt-3 text-center sm:mt-0 sm:text-left w-full">
                            <div class="flex justify-between items-start">
                                <h3 class="text-2xl leading-6 font-medium text-gray-900">Вход / Регистрация</h3>
                                <button id="closeAuthModal" type="button" class="text-gray-400 hover:text-gray-500 focus:outline-none">
                                    <i class="ri-close-line ri-xl"></i>
                                </button>
                            </div>
                            <div class="mt-4">
                                <div class="flex border-b">
                                    <button class="tab-button active px-4 py-2 font-medium" data-tab="login">Вход</button>
                                    <button class="tab-button px-4 py-2 font-medium" data-tab="register">Регистрация</button>
                                </div>
                                <div id="loginTab" class="tab-content p-4">
                                    <div class="mb-4">
                                        <label class="block text-gray-700 mb-2">Email</label>
                                        <input type="email" class="w-full border border-gray-300 rounded-lg py-2 px-3">
                                    </div>
                                    <div class="mb-4">
                                        <label class="block text-gray-700 mb-2">Пароль</label>
                                        <input type="password" class="w-full border border-gray-300 rounded-lg py-2 px-3">
                                    </div>
                                    <a href="../pages/profile.html"> <button class="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-700 transition">Войти</button> </a> 
                                </div>
                                <div id="registerTab" class="tab-content hidden p-4">
                                    <div class="mb-4">
                                        <label class="block text-gray-700 mb-2">Имя</label>
                                        <input type="text" class="w-full border border-gray-300 rounded-lg py-2 px-3">
                                    </div>
                                    <div class="mb-4">
                                        <label class="block text-gray-700 mb-2">Email</label>
                                        <input type="email" class="w-full border border-gray-300 rounded-lg py-2 px-3">
                                    </div>
                                    <div class="mb-4">
                                        <label class="block text-gray-700 mb-2">Пароль</label>
                                        <input type="password" class="w-full border border-gray-300 rounded-lg py-2 px-3">
                                    </div>
                                    <button class="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-700 transition">Зарегистрироваться</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(authModal);
    
    // Функция фильтрации и сортировки отелей
    function filterAndSortHotels() {
        const searchTerm = searchInput.value.toLowerCase();
        const maxBudget = parseInt(budgetSlider.value);
        const selectedSort = sortOrder.value;
        
        // Получаем значения фильтров
        const typeFilters = Array.from(document.querySelectorAll('input[id^="filter-hotel"], input[id^="filter-apartment"], input[id^="filter-villa"], input[id^="filter-hostel"]'))
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.id.replace('filter-', ''));
        
        const starFilters = Array.from(document.querySelectorAll('input[id^="filter-"][id$="stars"]'))
            .filter(checkbox => checkbox.checked)
            .map(checkbox => parseInt(checkbox.id.replace('filter-', '').replace('stars', '')));
        
        const mealFilters = Array.from(document.querySelectorAll('input[id^="filter-ai"], input[id^="filter-fb"], input[id^="filter-hb"], input[id^="filter-bb"], input[id^="filter-ro"]'))
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.id.replace('filter-', '').toUpperCase());
        
        const amenityFilters = Array.from(document.querySelectorAll('input[id^="filter-pool"], input[id^="filter-beach"], input[id^="filter-wifi"], input[id^="filter-spa"], input[id^="filter-gym"]'))
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.id.replace('filter-', ''));
        
        // Применяем фильтры
        let filteredHotels = hotels.filter(hotel => {
            const hotelName = hotel.getAttribute('data-name').toLowerCase();
            const hotelPrice = parseInt(hotel.getAttribute('data-price'));
            const hotelType = hotel.getAttribute('data-type');
            const hotelStars = parseInt(hotel.getAttribute('data-stars'));
            const hotelMeal = hotel.getAttribute('data-meal');
            
            // Фильтр по поисковому запросу
            if (searchTerm && !hotelName.includes(searchTerm)) {
                return false;
            }
            
            // Фильтр по бюджету
            if (hotelPrice > maxBudget) {
                return false;
            }
            
            // Фильтр по типу размещения
            if (typeFilters.length > 0 && !typeFilters.includes(hotelType)) {
                return false;
            }
            
            // Фильтр по звездам
            if (starFilters.length > 0 && !starFilters.includes(hotelStars)) {
                return false;
            }
            
            // Фильтр по питанию
            if (mealFilters.length > 0 && !mealFilters.includes(hotelMeal)) {
                return false;
            }
            
            
            return true;
        });
        
        // Сортировка отелей
        filteredHotels.sort((a, b) => {
            const priceA = parseInt(a.getAttribute('data-price'));
            const priceB = parseInt(b.getAttribute('data-price'));
            const nameA = a.getAttribute('data-name');
            const nameB = b.getAttribute('data-name');
            const ratingA = parseInt(a.getAttribute('data-rating'));
            const ratingB = parseInt(b.getAttribute('data-rating'));
            
            switch (selectedSort) {
                case 'price-asc':
                    return priceA - priceB;
                case 'price-desc':
                    return priceB - priceA;
                case 'name-asc':
                    return nameA.localeCompare(nameB);
                case 'rating-desc':
                    return ratingB - ratingA;
                default:
                    return 0;
            }
        });
        
        // Обновляем DOM
        hotelList.innerHTML = '';
        
        if (filteredHotels.length === 0) {
            const noResults = document.createElement('div');
            noResults.className = 'text-center py-8';
            noResults.innerHTML = `
                <i class="ri-search-line ri-3x text-gray-300 mb-2"></i>
                <p class="text-gray-500">По вашему запросу ничего не найдено</p>
                <p class="text-gray-500 text-sm mt-1">Попробуйте изменить параметры поиска</p>
            `;
            hotelList.appendChild(noResults);
        } else {
            filteredHotels.forEach(hotel => {
                hotelList.appendChild(hotel);
            });
        }
        
        // Обновляем счетчик результатов
        resultsCount.textContent = filteredHotels.length;
    }
    
    // Функция открытия модального окна с информацией о товаре
    function openHotelModal(card) {
        const id = card.getAttribute('data-id');
        const name = card.getAttribute('data-name');
        const price = card.getAttribute('data-price');
        const rating = card.getAttribute('data-rating');
        const meal = card.getAttribute('data-meal');
        const type = card.getAttribute('data-type');
        const stars = card.getAttribute('data-stars');
        const location = card.querySelector('p.text-sm').textContent;
        const image = card.querySelector('img').src;
        const description = card.querySelector('p.text-gray-700').textContent;
        
        // Заполняем модальное окно данными
        modalTitle.textContent = name;
        modalImage.src = image;
        modalLocation.textContent = location;
        modalPrice.textContent = `${parseInt(price).toLocaleString('ru-RU')} ₽`;
        modalDescription.textContent = description;
        
        // Устанавливаем рейтинг (звезды)
        modalRating.innerHTML = '';
        for (let i = 1; i <= 5; i++) {
            const star = document.createElement('i');
            star.className = i <= stars ? 'ri-star-fill text-yellow-400' : 'ri-star-line text-yellow-400';
            modalRating.appendChild(star);
        }
        
        // Устанавливаем тип размещения
        let typeText = '';
        switch(type) {
            case 'hotel': typeText = 'Отель'; break;
            case 'apartment': typeText = 'Апартаменты'; break;
            case 'villa': typeText = 'Вилла'; break;
            case 'hostel': typeText = 'Хостел'; break;
            default: typeText = type;
        }
        modalType.textContent = typeText;
        
        // Устанавливаем тип питания
        let mealText = '';
        switch(meal) {
            case 'AI': mealText = 'All Inclusive'; break;
            case 'FB': mealText = 'Полный пансион'; break;
            case 'HB': mealText = 'Полупансион'; break;
            case 'BB': mealText = 'Завтраки'; break;
            case 'RO': mealText = 'Без питания'; break;
            default: mealText = meal;
        }
        modalMeal.textContent = mealText;
        
        // Устанавливаем теги (удобства)
        modalTags.innerHTML = '';
        const tags = card.querySelectorAll('.flex-wrap span');
        tags.forEach(tag => {
            const clone = tag.cloneNode(true);
            modalTags.appendChild(clone);
        });
        
        // Устанавливаем удобства
        modalAmenities.innerHTML = `
            <div class="flex items-center">
                <i class="ri-wifi-line mr-2"></i> Бесплатный Wi-Fi
            </div>
            <div class="flex items-center">
                <i class="ri-restaurant-line mr-2"></i> Ресторан
            </div>
            <div class="flex items-center">
                <i class="ri-swimming-pool-line mr-2"></i> Бассейн
            </div>
            <div class="flex items-center">
                <i class="ri-parking-box-line mr-2"></i> Парковка
            </div>
            <div class="flex items-center">
                <i class="ri-airplay-line mr-2"></i> Кондиционер
            </div>
            <div class="flex items-center">
                <i class="ri-heart-pulse-line mr-2"></i> СПА-центр
            </div>
        `;
        
        // Устанавливаем обработчик для кнопки "Добавить в корзину" в модальном окне
        modalAddToCart.onclick = () => {
            addToCart(card);
            hotelModal.classList.add('hidden');
        };
        
        // Показываем модальное окно
        hotelModal.classList.remove('hidden');
    }
    
    // Функция добавления товара в корзину
    function addToCart(card) {
        const id = card.getAttribute('data-id');
        const name = card.getAttribute('data-name');
        const price = parseInt(card.getAttribute('data-price'));
        const image = card.querySelector('img').src;
        
        // Проверяем, есть ли уже такой товар в корзине
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id,
                name,
                price,
                image,
                quantity: 1
            });
        }
        
        // Обновляем корзину
        updateCart();
        
        // Показываем уведомление
        showNotification(`${name} добавлен в корзину`);
    }
    
    // Функция обновления корзины
    function updateCart() {
        // Обновляем бейдж с количеством товаров
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalItems;
        
        if (totalItems > 0) {
            cartBadge.classList.remove('hidden');
        } else {
            cartBadge.classList.add('hidden');
        }
        
        // Обновляем список товаров в модальном окне корзины
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            emptyCartMessage.classList.remove('hidden');
            checkoutButton.disabled = true;
        } else {
            emptyCartMessage.classList.add('hidden');
            checkoutButton.disabled = false;
            
            cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.className = 'flex items-center justify-between border-b pb-4';
                cartItem.innerHTML = `
                    <div class="flex items-center">
                        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg mr-4">
                        <div>
                            <h4 class="font-medium">${item.name}</h4>
                            <p class="text-sm text-gray-500">${item.price.toLocaleString('ru-RU')} ₽ x ${item.quantity}</p>
                        </div>
                    </div>
                    <div class="flex items-center">
                        <span class="font-medium mr-4">${(item.price * item.quantity).toLocaleString('ru-RU')} ₽</span>
                        <button class="remove-from-cart text-red-500 hover:text-red-700" data-id="${item.id}">
                            <i class="ri-delete-bin-line"></i>
                        </button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItem);
            });
            
            // Добавляем обработчики для кнопок удаления
            document.querySelectorAll('.remove-from-cart').forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = e.currentTarget.getAttribute('data-id');
                    removeFromCart(id);
                });
            });
        }
        
        // Обновляем общую сумму
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `${total.toLocaleString('ru-RU')} ₽`;
    }
    
    // Функция удаления товара из корзины
    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCart();
    }
    
    // Функция показа уведомления
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center';
        notification.innerHTML = `
            <i class="ri-checkbox-circle-fill mr-2"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('opacity-0', 'transition-opacity', 'duration-300');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
    // Обработчики событий для карточек товаров
    document.querySelectorAll('.hotel-card').forEach(card => {
        // Открытие модального окна при клике на карточку
        card.addEventListener('click', (e) => {
            // Проверяем, не был ли клик по кнопке "Добавить в корзину"
            if (!e.target.closest('.add-to-cart')) {
                openHotelModal(card);
            }
        });
        
        // Добавление в корзину
        const addToCartButton = card.querySelector('.add-to-cart');
        addToCartButton.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(card);
        });
    });
    
    // Обработчики событий для модальных окон
    closeModal.addEventListener('click', () => {
        hotelModal.classList.add('hidden');
    });
    
    cartButton.addEventListener('click', () => {
        cartModal.classList.remove('hidden');
    });
    
    closeCartModal.addEventListener('click', () => {
        cartModal.classList.add('hidden');
    });
    
    // Обработчик для кнопки входа
    loginButton.addEventListener('click', () => {
        authModal.classList.remove('hidden');
    });
    
    // Обработчик для закрытия модального окна авторизации
    const closeAuthModal = document.getElementById('closeAuthModal');
    if (closeAuthModal) {
        closeAuthModal.addEventListener('click', () => {
            authModal.classList.add('hidden');
        });
    }
    
    // Обработчики для табов в модальном окне авторизации
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            const tabContainer = this.closest('div').parentElement;
            
            // Обновляем активную кнопку таба
            tabContainer.querySelectorAll('.tab-button').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
            
            // Показываем выбранный контент таба
            tabContainer.querySelectorAll('.tab-content').forEach(content => {
                content.classList.add('hidden');
            });
            tabContainer.querySelector(`#${tabName}Tab`).classList.remove('hidden');
        });
    });
    
    checkoutButton.addEventListener('click', () => {
        alert('Заказ оформлен! Спасибо за покупку.');
        cart = [];
        updateCart();
        cartModal.classList.add('hidden');
    });
    
    // Закрытие модальных окон при клике вне их области
    window.addEventListener('click', (e) => {
        if (e.target === hotelModal) {
            hotelModal.classList.add('hidden');
        }
        if (e.target === cartModal) {
            cartModal.classList.add('hidden');
        }
        if (e.target === authModal) {
            authModal.classList.add('hidden');
        }
    });
    
    // Инициализация корзины при загрузке страницы
    updateCart();
    
    // Обработчик для ползунка бюджета
    budgetSlider.addEventListener('input', () => {
        budgetValue.textContent = `${parseInt(budgetSlider.value).toLocaleString('ru-RU')} ₽`;
    });
    
    // Обработчики событий для фильтрации и сортировки
    searchButton.addEventListener('click', filterAndSortHotels);
    sortOrder.addEventListener('change', filterAndSortHotels);
    
    // Обработчики для чекбоксов фильтров
    const filterCheckboxes = document.querySelectorAll('input[type="checkbox"][id^="filter-"]');
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', filterAndSortHotels);
    });
    
    // Инициализация фильтрации и сортировки
    filterAndSortHotels();
    
    // Переключение темы
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Проверяем сохранённую тему
    if (localStorage.getItem('theme') === 'dark') {
        html.classList.add('dark');
        themeToggle.innerHTML = '<i class="ri-sun-line ri-lg"></i>';
    }
    
    themeToggle.addEventListener('click', () => {
        html.classList.toggle('dark');
    
        if (html.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="ri-sun-line ri-lg"></i>';
        } else {
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="ri-moon-line ri-lg"></i>';
        }
    });
    
    // Анимация подчеркивания для навигации
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.querySelector('span').classList.add('w-full');
        });
        link.addEventListener('mouseleave', function() {
            this.querySelector('span').classList.remove('w-full');
        });
    });
});   document.getElementById('mobileMenuButton').addEventListener('click', function() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
  });