// Training and Development Page JavaScript

// Modal functions
function openAddCourseModal() {
    const modal = document.getElementById('addCourseModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Animate modal
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function closeAddCourseModal() {
    const modal = document.getElementById('addCourseModal');
    modal.classList.remove('active');
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
    
    // Reset form
    document.getElementById('addCourseForm').reset();
}

function saveCourse() {
    const form = document.getElementById('addCourseForm');
    if (form.checkValidity()) {
        // Show loading
        const submitBtn = document.querySelector('#addCourseModal .btn-primary');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            showNotification('تم إضافة الدورة بنجاح', 'success');
            closeAddCourseModal();
            form.reset();
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    } else {
        form.reportValidity();
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('addCourseModal');
    if (event.target === modal) {
        closeAddCourseModal();
    }
}

// Notification function (using the global function from script.js)
function showNotification(message, type = 'info') {
    // Use the global notification function if available
    if (typeof window.showNotification === 'function') {
        window.showNotification(message, type, 3000);
    } else {
        // Fallback notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'var(--success-color)' : 'var(--primary-color)'};
            color: white;
            padding: 1rem;
            border-radius: 8px;
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Hide notification after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize search functionality
    initializeSearch();
    
    // Initialize filters
    initializeFilters();
    
    // Initialize progress bars
    animateProgressBars();
    
    // Close modal when clicking outside
    const modal = document.getElementById('addCourseModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeAddCourseModal();
            }
        });
    }
});

function initializeSearch() {
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const trainingCards = document.querySelectorAll('.training-grid .card');
            
            trainingCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const description = card.querySelector('p').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

function initializeFilters() {
    const filterSelects = document.querySelectorAll('.form-control');
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            // Implement filter logic here
            console.log('Filter changed:', this.value);
            
            // Show notification for filter change
            showNotification(`تم تطبيق الفلتر: ${this.value}`, 'info');
        });
    });
}

// Progress bar animation
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
}

// Training card actions
function viewCourseDetails(courseId) {
    showNotification('جاري فتح تفاصيل الدورة...', 'info');
    // Implement course details view
}

function registerEmployees(courseId) {
    showNotification('جاري فتح صفحة تسجيل الموظفين...', 'info');
    // Implement employee registration
}

function viewCertificates(courseId) {
    showNotification('جاري فتح الشهادات...', 'info');
    // Implement certificates view
}

function viewProgress(employeeId) {
    showNotification('جاري فتح تفاصيل التقدم...', 'info');
    // Implement progress view
}

function issueCertificate(employeeId) {
    showNotification('جاري إصدار الشهادة...', 'info');
    setTimeout(() => {
        showNotification('تم إصدار الشهادة بنجاح', 'success');
    }, 2000);
}

// Export functions for global access
window.openAddCourseModal = openAddCourseModal;
window.closeAddCourseModal = closeAddCourseModal;
window.saveCourse = saveCourse;
window.viewCourseDetails = viewCourseDetails;
window.registerEmployees = registerEmployees;
window.viewCertificates = viewCertificates;
window.viewProgress = viewProgress;
window.issueCertificate = issueCertificate;
