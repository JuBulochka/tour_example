        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        const html = document.documentElement;
        
        themeToggle.addEventListener('click', () => {
            html.classList.toggle('dark');
            if (html.classList.contains('dark')) {
                themeToggle.innerHTML = '<i class="ri-sun-line ri-lg"></i>';
                localStorage.setItem('theme', 'dark');
            } else {
                themeToggle.innerHTML = '<i class="ri-moon-line ri-lg"></i>';
                localStorage.setItem('theme', 'light');
            }
        });

        const profileTab = document.getElementById('profileTab');
        const purchasesTab = document.getElementById('purchasesTab');
        const settingsTab = document.getElementById('settingsTab');
        const profileSection = document.getElementById('profileSection');
        const purchasesSection = document.getElementById('purchasesSection');
        const settingsSection = document.getElementById('settingsSection');
    
        function switchTab(activeTab, activeSection) {
            // Remove active class from all tabs
            [profileTab, purchasesTab, settingsTab].forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Hide all sections
            [profileSection, purchasesSection, settingsSection].forEach(section => {
                section.classList.add('hidden');
            });
            
            // Add active class to clicked tab and show corresponding section
            activeTab.classList.add('active');
            activeSection.classList.remove('hidden');
        }
    
        profileTab.addEventListener('click', () => switchTab(profileTab, profileSection));
        purchasesTab.addEventListener('click', () => switchTab(purchasesTab, purchasesSection));
        settingsTab.addEventListener('click', () => switchTab(settingsTab, settingsSection));
    
        // Profile edit functionality
        const editProfileBtn = document.getElementById('editProfileBtn');
        const cancelEditBtn = document.getElementById('cancelEditBtn');
        const profileInfoView = document.getElementById('profileInfoView');
        const profileInfoForm = document.getElementById('profileInfoForm');
    
        editProfileBtn.addEventListener('click', () => {
            profileInfoView.classList.add('hidden');
            profileInfoForm.classList.remove('hidden');
        });
    
        cancelEditBtn.addEventListener('click', () => {
            profileInfoForm.classList.add('hidden');
            profileInfoView.classList.remove('hidden');
        });
    
        profileInfoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Update view with new values
            document.getElementById('viewFirstName').textContent = document.getElementById('editFirstName').value;
            document.getElementById('viewLastName').textContent = document.getElementById('editLastName').value;
            document.getElementById('viewEmail').textContent = document.getElementById('editEmail').value;
            document.getElementById('viewPhone').textContent = document.getElementById('editPhone').value;
            document.getElementById('viewAddress').textContent = document.getElementById('editAddress').value;
            document.getElementById('viewBio').textContent = document.getElementById('editBio').value;
            
            // Switch back to view mode
            profileInfoForm.classList.add('hidden');
            profileInfoView.classList.remove('hidden');
            
            // Show success message (you can implement a toast notification)
            alert('Профиль успешно обновлен!');
        });
    
        // Avatar upload functionality
        const avatarInput = document.getElementById('avatarInput');
        const profileAvatar = document.getElementById('profileAvatar');
        const userAvatar = document.getElementById('userAvatar');
    
        avatarInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    profileAvatar.src = event.target.result;
                    userAvatar.src = event.target.result; // Update avatar in header too
                };
                reader.readAsDataURL(file);
            }
        });
    
        // Cart badge functionality
        const cartBadge = document.getElementById('cartBadge');
        const cartButton = document.getElementById('cartButton');
    
        // Simulate items in cart (in a real app, this would come from your backend)
        let cartItems = 2;
        if (cartItems > 0) {
            cartBadge.textContent = cartItems;
            cartBadge.classList.remove('hidden');
        }
    
        cartButton.addEventListener('click', () => {
            // In a real app, this would open a cart modal or navigate to cart page
            alert('Корзина будет показана здесь');
        });
    
        // Responsive adjustments
        function handleResize() {
            // You can add responsive JS adjustments here if needed
        }
    
        window.addEventListener('resize', handleResize);
        handleResize();