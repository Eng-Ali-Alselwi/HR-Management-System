// Responsive Sidebar Management for HR Management System

// Initialize responsive sidebar functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeResponsiveSidebar();
});

// Initialize responsive sidebar
function initializeResponsiveSidebar() {
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    console.log('Initializing responsive sidebar...');
    console.log('Hamburger menu:', hamburgerMenu);
    console.log('Sidebar:', sidebar);
    console.log('Sidebar overlay:', sidebarOverlay);

    if (!hamburgerMenu || !sidebar || !sidebarOverlay) {
        console.warn('Responsive sidebar elements not found');
        return;
    }

    // Hamburger menu click handler
    hamburgerMenu.addEventListener('click', function() {
        console.log('Hamburger menu clicked!');
        toggleSidebar();
    });

    // Overlay click handler
    sidebarOverlay.addEventListener('click', function() {
        closeSidebar();
    });

    // Close sidebar when clicking on menu items (mobile)
    const sidebarMenuItems = document.querySelectorAll('.sidebar-menu a');
    sidebarMenuItems.forEach(item => {
        item.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                closeSidebar();
            }
        });
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeSidebar();
        }
    });

    // Handle escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeSidebar();
        }
    });

    // Initialize sidebar search functionality
    initializeSidebarSearch();
    
    // Initialize sidebar close button
    initializeSidebarCloseButton();
}

// Toggle sidebar
function toggleSidebar() {
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    if (sidebar && sidebarOverlay && hamburgerMenu) {
        const isActive = sidebar.classList.contains('active');
        
        if (isActive) {
            closeSidebar();
        } else {
            sidebar.classList.add('active');
            sidebarOverlay.classList.add('active');
            hamburgerMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Debug log
            console.log('Sidebar opened:', sidebar.classList.contains('active'));
        }
    }
}

// Close sidebar
function closeSidebar() {
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    if (sidebar && sidebarOverlay && hamburgerMenu) {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
        hamburgerMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Initialize sidebar search
function initializeSidebarSearch() {
    const sidebarSearchInput = document.querySelector('.sidebar-search .search-input');
    if (!sidebarSearchInput) return;

    sidebarSearchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const menuItems = document.querySelectorAll('.sidebar-menu li');

        menuItems.forEach(item => {
            const link = item.querySelector('a');
            const text = link.textContent.toLowerCase();
            
            if (text.includes(searchTerm)) {
                item.style.display = '';
                item.style.opacity = '1';
            } else {
                item.style.opacity = '0.3';
            }
        });

        // Show all items if search is empty
        if (searchTerm === '') {
            menuItems.forEach(item => {
                item.style.opacity = '1';
            });
        }
    });

    // Clear search on focus if empty
    sidebarSearchInput.addEventListener('focus', function() {
        if (this.value === '') {
            const menuItems = document.querySelectorAll('.sidebar-menu li');
            menuItems.forEach(item => {
                item.style.opacity = '1';
            });
        }
    });
}

// Initialize sidebar close button
function initializeSidebarCloseButton() {
    const sidebarCloseBtn = document.querySelector('.sidebar-close');
    if (!sidebarCloseBtn) return;

    sidebarCloseBtn.addEventListener('click', function() {
        closeSidebar();
    });
}

// Utility function to check if device is mobile
function isMobileDevice() {
    return window.innerWidth <= 768;
}

// Utility function to check if device is tablet
function isTabletDevice() {
    return window.innerWidth > 768 && window.innerWidth <= 1024;
}

// Utility function to check if device is desktop
function isDesktopDevice() {
    return window.innerWidth > 1024;
}

// Handle responsive table
function initializeResponsiveTable() {
    const tables = document.querySelectorAll('.table-container');
    
    tables.forEach(table => {
        if (isMobileDevice()) {
            table.style.overflowX = 'auto';
        }
    });
}

// Handle responsive cards
function initializeResponsiveCards() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        if (isMobileDevice()) {
            card.style.marginBottom = '1rem';
            card.style.padding = '1rem';
        }
    });
}

// Handle responsive forms
function initializeResponsiveForms() {
    const formRows = document.querySelectorAll('.form-row');
    
    formRows.forEach(row => {
        if (isMobileDevice()) {
            row.style.gridTemplateColumns = '1fr';
        }
    });
}

// Initialize all responsive features
function initializeAllResponsiveFeatures() {
    initializeResponsiveSidebar();
    initializeResponsiveTable();
    initializeResponsiveCards();
    initializeResponsiveForms();
}

// Export functions for global access
window.toggleSidebar = toggleSidebar;
window.closeSidebar = closeSidebar;
window.isMobileDevice = isMobileDevice;
window.isTabletDevice = isTabletDevice;
window.isDesktopDevice = isDesktopDevice;
window.initializeAllResponsiveFeatures = initializeAllResponsiveFeatures;
