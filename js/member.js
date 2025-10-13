// Member Management Module
class MemberManager {
    constructor() {
        this.currentUser = null;
        this.init();
    }
    
    init() {
        // Load user from localStorage
        const userData = localStorage.getItem('currentUser');
        if (userData) {
            this.currentUser = JSON.parse(userData);
            this.updateUI();
        }
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.getAttribute('data-tab');
                this.switchTab(tab);
            });
        });
        
        // Login
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => this.handleLogin());
        }
        
        // Register
        const registerBtn = document.getElementById('registerBtn');
        if (registerBtn) {
            registerBtn.addEventListener('click', () => this.handleRegister());
        }
        
        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }
        
        // Plan selection
        document.querySelectorAll('[data-plan]').forEach(btn => {
            btn.addEventListener('click', () => {
                const plan = btn.getAttribute('data-plan');
                this.selectPlan(plan);
            });
        });
        
        // Payment methods
        document.querySelectorAll('[data-method]').forEach(btn => {
            btn.addEventListener('click', () => {
                const method = btn.getAttribute('data-method');
                this.selectPaymentMethod(method);
            });
        });
        
        // Modal close
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeModal();
            });
        });
        
        // Copy button
        document.querySelectorAll('.btn-copy').forEach(btn => {
            btn.addEventListener('click', () => {
                const code = btn.previousElementSibling;
                navigator.clipboard.writeText(code.textContent);
                this.showMessage(i18n.translate('copySuccess'));
            });
        });
    }
    
    switchTab(tab) {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-tab') === tab) {
                btn.classList.add('active');
            }
        });
        
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const targetTab = document.getElementById(`${tab}Tab`);
        if (targetTab) {
            targetTab.classList.add('active');
        }
    }
    
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    handleLogin() {
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        
        if (!email || !password) {
            this.showMessage(i18n.translate('fillAllFields'), 'error');
            return;
        }
        
        if (!this.validateEmail(email)) {
            this.showMessage(i18n.translate('invalidEmail'), 'error');
            return;
        }
        
        // Simulate login (in real app, this would call an API)
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        const user = users[email];
        
        if (user && user.password === password) {
            this.currentUser = {
                email: email,
                membershipStatus: user.membershipStatus || 'free',
                expiryDate: user.expiryDate || null
            };
            
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            this.updateUI();
            this.showMessage(i18n.translate('loginSuccess'), 'success');
        } else {
            this.showMessage('Login failed. Please check your credentials.', 'error');
        }
    }
    
    handleRegister() {
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (!email || !password || !confirmPassword) {
            this.showMessage(i18n.translate('fillAllFields'), 'error');
            return;
        }
        
        if (!this.validateEmail(email)) {
            this.showMessage(i18n.translate('invalidEmail'), 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            this.showMessage(i18n.translate('passwordMismatch'), 'error');
            return;
        }
        
        // Simulate registration
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        
        if (users[email]) {
            this.showMessage('Email already registered.', 'error');
            return;
        }
        
        users[email] = {
            password: password,
            membershipStatus: 'free',
            expiryDate: null
        };
        
        localStorage.setItem('users', JSON.stringify(users));
        
        // Auto login
        this.currentUser = {
            email: email,
            membershipStatus: 'free',
            expiryDate: null
        };
        
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        this.updateUI();
        this.showMessage(i18n.translate('registerSuccess'), 'success');
    }
    
    handleLogout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateUI();
        this.showMessage(i18n.translate('logoutSuccess'), 'success');
    }
    
    updateUI() {
        const loginCard = document.getElementById('loginCard');
        const memberDashboard = document.getElementById('memberDashboard');
        const memberStatus = document.getElementById('memberStatus');
        
        if (this.currentUser) {
            // Show dashboard, hide login
            loginCard.classList.add('hidden');
            memberDashboard.classList.remove('hidden');
            
            // Update dashboard info
            document.getElementById('userEmail').textContent = this.currentUser.email;
            
            const statusText = this.currentUser.membershipStatus === 'premium' 
                ? i18n.translate('premiumMember')
                : i18n.translate('freeMember');
            document.getElementById('membershipStatus').textContent = statusText;
            
            const expiryText = this.currentUser.expiryDate || '--';
            document.getElementById('expiryDate').textContent = expiryText;
            
            // Update sidebar status
            memberStatus.innerHTML = `
                <div style="font-size: 0.75rem; color: var(--text-secondary);">${this.currentUser.email}</div>
                <div style="font-size: 0.875rem; color: var(--primary-color); margin-top: 0.25rem;">${statusText}</div>
            `;
        } else {
            // Show login, hide dashboard
            loginCard.classList.remove('hidden');
            memberDashboard.classList.add('hidden');
            
            // Update sidebar status
            memberStatus.innerHTML = `<span data-i18n="notLoggedIn">${i18n.translate('notLoggedIn')}</span>`;
        }
    }
    
    selectPlan(plan) {
        if (!this.currentUser) {
            this.showMessage('Please login first.', 'error');
            return;
        }
        
        // Show payment modal
        const modal = document.getElementById('paymentModal');
        modal.classList.add('active');
        modal.dataset.selectedPlan = plan;
    }
    
    selectPaymentMethod(method) {
        // Hide all payment details
        document.getElementById('alipayDetails').classList.add('hidden');
        document.getElementById('usdtDetails').classList.add('hidden');
        
        // Show selected payment method details
        const paymentDetails = document.getElementById('paymentDetails');
        paymentDetails.classList.remove('hidden');
        
        if (method === 'alipay') {
            document.getElementById('alipayDetails').classList.remove('hidden');
        } else if (method === 'usdt') {
            document.getElementById('usdtDetails').classList.remove('hidden');
        }
        
        // In a real app, this would initiate the payment process
        this.showMessage('Payment initiated. Please complete the payment.', 'info');
    }
    
    closeModal() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
        
        // Reset payment details
        document.getElementById('paymentDetails').classList.add('hidden');
    }
    
    showMessage(message, type = 'info') {
        // Simple toast notification
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--danger)' : 'var(--primary-color)'};
            color: white;
            border-radius: 8px;
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// Add toast animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Global member manager instance
const memberManager = new MemberManager();
