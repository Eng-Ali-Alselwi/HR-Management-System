// Main JavaScript for HR Management System

// Global variables
let currentUser = null;
let sidebarCollapsed = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadUserData();
});

// Initialize application
function initializeApp() {
    // No authentication check - allow access to all pages
    const currentPage = window.location.pathname.split('/').pop();
    
    // Initialize sidebar
    initializeSidebar();
    
    // Initialize notifications
    initializeNotifications();
    
    // Set active navigation item
    setActiveNavigation();
}

// Setup event listeners
function setupEventListeners() {
    // Sidebar toggle
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }
    
    // User menu
    const userMenu = document.querySelector('.user-menu');
    if (userMenu) {
        userMenu.addEventListener('click', toggleUserMenu);
    }
    
    // Search functionality
    const searchInputs = document.querySelectorAll('.search-box input');
    searchInputs.forEach(input => {
        input.addEventListener('input', handleSearch);
    });
    
    // Form submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit);
    });
}

// Initialize sidebar
function initializeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;
    
    // Check for saved state
    const savedState = localStorage.getItem('sidebarCollapsed');
    if (savedState === 'true') {
        sidebar.classList.add('collapsed');
        sidebarCollapsed = true;
    }
}

// Toggle sidebar
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (sidebar) {
        sidebar.classList.toggle('collapsed');
        sidebarCollapsed = !sidebarCollapsed;
        
        // Save state
        localStorage.setItem('sidebarCollapsed', sidebarCollapsed);
        
        // Update main content
        if (mainContent) {
            mainContent.classList.toggle('expanded');
        }
    }
}

// Toggle user menu
function toggleUserMenu() {
    const userMenu = document.querySelector('.user-menu');
    if (userMenu) {
        userMenu.classList.toggle('active');
    }
}

// Set active navigation item
function setActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        if (link) {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        }
    });
}

// Handle search
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    const searchType = event.target.getAttribute('data-search-type') || 'general';
    
    // Implement search based on page type
    switch (searchType) {
        case 'employees':
            searchEmployees(searchTerm);
            break;
        case 'training':
            searchTraining(searchTerm);
            break;
        case 'performance':
            searchPerformance(searchTerm);
            break;
        case 'rewards':
            searchRewards(searchTerm);
            break;
        default:
            // General search
            break;
    }
}

// Search employees
function searchEmployees(searchTerm) {
    const employeeRows = document.querySelectorAll('.employee-row');
    employeeRows.forEach(row => {
        const employeeName = row.querySelector('.employee-name')?.textContent.toLowerCase();
        const employeeDepartment = row.querySelector('.employee-department')?.textContent.toLowerCase();
        
        if (employeeName?.includes(searchTerm) || employeeDepartment?.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Search training courses
function searchTraining(searchTerm) {
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
        const courseName = card.querySelector('.course-name')?.textContent.toLowerCase();
        const courseDescription = card.querySelector('.course-description')?.textContent.toLowerCase();
        
        if (courseName?.includes(searchTerm) || courseDescription?.includes(searchTerm)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

// Search performance evaluations
function searchPerformance(searchTerm) {
    const evaluationRows = document.querySelectorAll('.evaluation-row');
    evaluationRows.forEach(row => {
        const employeeName = row.querySelector('.employee-name')?.textContent.toLowerCase();
        const evaluationPeriod = row.querySelector('.evaluation-period')?.textContent.toLowerCase();
        
        if (employeeName?.includes(searchTerm) || evaluationPeriod?.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Search rewards
function searchRewards(searchTerm) {
    const rewardRows = document.querySelectorAll('.reward-row');
    rewardRows.forEach(row => {
        const employeeName = row.querySelector('.employee-name')?.textContent.toLowerCase();
        const rewardType = row.querySelector('.reward-type')?.textContent.toLowerCase();
        
        if (employeeName?.includes(searchTerm) || rewardType?.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Handle form submissions
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formType = form.getAttribute('data-form-type');
    
    // Validate form
    if (!validateForm(form)) {
        return;
    }
    
    // Handle different form types
    switch (formType) {
        case 'login':
            handleLogin(form);
            break;
        case 'register':
            handleRegister(form);
            break;
        case 'employee':
            handleEmployeeForm(form);
            break;
        default:
            // Default form handling
            showNotification('تم حفظ البيانات بنجاح', 'success');
            break;
    }
}

// Validate form
function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
            showFieldError(field, 'هذا الحقل مطلوب');
        } else {
            field.classList.remove('error');
            clearFieldError(field);
        }
    });
    
    return isValid;
}

// Show field error
function showFieldError(field, message) {
    let errorElement = field.parentNode.querySelector('.field-error');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        field.parentNode.appendChild(errorElement);
    }
    errorElement.textContent = message;
}

// Clear field error
function clearFieldError(field) {
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// Handle login
function handleLogin(form) {
    const formData = new FormData(form);
    const username = formData.get('username');
    const password = formData.get('password');
    
    // Simple validation
    if (username && password) {
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    } else {
        showNotification('خطأ في اسم المستخدم أو كلمة المرور', 'error');
    }
}

// Handle register
function handleRegister(form) {
    const formData = new FormData(form);
    
    // Simulate registration
    showNotification('تم إنشاء الحساب بنجاح', 'success');
    
    // Redirect to login
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Handle employee form
function handleEmployeeForm(form) {
    const formData = new FormData(form);
    
    // Simulate employee data save
    showNotification('تم حفظ بيانات الموظف بنجاح', 'success');
    
    // Close modal if exists
    const modal = form.closest('.modal');
    if (modal) {
        closeModal(modal);
    }
    
    // Refresh employee list if on employees page
    if (window.location.pathname.includes('employees.html')) {
        // Trigger employee list refresh
        if (typeof refreshEmployeeList === 'function') {
            refreshEmployeeList();
        }
    }
}

// Load user data
function loadUserData() {
    // Set default user data
    const userNameElements = document.querySelectorAll('.user-name');
    userNameElements.forEach(element => {
        element.textContent = 'مستخدم النظام';
    });
}

// Initialize notifications
function initializeNotifications() {
    // Create notification container if it doesn't exist
    if (!document.querySelector('.notification-container')) {
        const container = document.createElement('div');
        container.className = 'notification-container';
        document.body.appendChild(container);
    }
}

// Show notification
function showNotification(message, type = 'info', duration = 3000) {
    const container = document.querySelector('.notification-container') || document.body;
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${getNotificationIcon(type)}"></i>
        <span>${message}</span>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(notification);
    
    // Auto remove after duration
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, duration);
}

// Get notification icon
function getNotificationIcon(type) {
    switch (type) {
        case 'success':
            return 'fa-check-circle';
        case 'error':
            return 'fa-exclamation-circle';
        case 'warning':
            return 'fa-exclamation-triangle';
        default:
            return 'fa-info-circle';
    }
}

// Close modal
function closeModal(modal) {
    if (modal) {
        modal.style.display = 'none';
    }
}

// Open modal
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

// Logout function
function logout() {
    // Redirect to login
    window.location.href = 'index.html';
}

// Format currency
function formatCurrency(amount, currency = 'SAR') {
    return new Intl.NumberFormat('ar-SA', {
        style: 'currency',
        currency: currency
    }).format(amount);
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Format number
function formatNumber(number) {
    return new Intl.NumberFormat('ar-SA').format(number);
}

// Calculate percentage
function calculatePercentage(value, total) {
    if (total === 0) return 0;
    return Math.round((value / total) * 100);
}

// Generate random ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Toggle password visibility
function togglePassword(inputId = 'password', iconId = 'toggleIcon') {
    const passwordInput = document.getElementById(inputId);
    const toggleIcon = document.getElementById(iconId);
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// Export functions for global access
window.toggleSidebar = toggleSidebar;
window.toggleUserMenu = toggleUserMenu;
window.logout = logout;
window.showNotification = showNotification;
window.openModal = openModal;
window.closeModal = closeModal;
window.formatCurrency = formatCurrency;
window.formatDate = formatDate;
window.formatNumber = formatNumber;
window.togglePassword = togglePassword;

