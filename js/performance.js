// Performance Evaluation Page JavaScript

// Modal functions
function openEvaluationModal() {
    const modal = document.getElementById('evaluationModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Animate modal
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    
    initializeRatingInputs();
}

function closeEvaluationModal() {
    const modal = document.getElementById('evaluationModal');
    modal.classList.remove('active');
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
    
    // Reset form
    document.getElementById('evaluationForm').reset();
}

function openGoalModal() {
    showNotification('سيتم إضافة هذه الميزة قريباً', 'info');
}

function saveEvaluation() {
    const form = document.getElementById('evaluationForm');
    if (form.checkValidity()) {
        // Show loading
        const submitBtn = document.querySelector('#evaluationModal .btn-primary');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            showNotification('تم حفظ التقييم بنجاح', 'success');
            closeEvaluationModal();
            form.reset();
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    } else {
        form.reportValidity();
    }
}

// Rating input functionality
function initializeRatingInputs() {
    const ratingInputs = document.querySelectorAll('.rating-input');
    ratingInputs.forEach(container => {
        const stars = container.querySelectorAll('i');
        let currentRating = 0;
        
        stars.forEach((star, index) => {
            star.addEventListener('click', function() {
                currentRating = index + 1;
                updateStars(stars, currentRating);
            });
            
            star.addEventListener('mouseenter', function() {
                updateStars(stars, index + 1);
            });
        });
        
        container.addEventListener('mouseleave', function() {
            updateStars(stars, currentRating);
        });
    });
}

function updateStars(stars, rating) {
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('filled');
            star.style.color = '#ffc107';
        } else {
            star.classList.remove('filled');
            star.style.color = '#ddd';
        }
    });
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('evaluationModal');
    if (event.target === modal) {
        closeEvaluationModal();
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
    const modal = document.getElementById('evaluationModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeEvaluationModal();
            }
        });
    }
});

function initializeSearch() {
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const tableRows = document.querySelectorAll('.table tbody tr');
            
            tableRows.forEach(row => {
                const employeeName = row.querySelector('td:first-child div div:first-child').textContent.toLowerCase();
                const department = row.cells[1].textContent.toLowerCase();
                
                if (employeeName.includes(searchTerm) || department.includes(searchTerm)) {
                    row.style.display = 'table-row';
                } else {
                    row.style.display = 'none';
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

// Performance chart initialization
function initializePerformanceChart() {
    const canvas = document.getElementById('performanceChart');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        
        // Sample data - in a real application, this would come from the server
        const data = {
            labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
            datasets: [{
                label: 'متوسط الأداء',
                data: [3.8, 4.0, 4.2, 4.1, 4.3, 4.2],
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                tension: 0.4,
                fill: true
            }]
        };
        
        // Chart configuration
        const config = {
            type: 'line',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 5,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        };
        
        // Create chart (requires Chart.js library)
        // new Chart(ctx, config);
    }
}

// Progress bar animation
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill, .stat-fill');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
}

// Employee actions
function viewEmployeeDetails(employeeId) {
    showNotification('جاري فتح تفاصيل الموظف...', 'info');
    // Implement employee details view
}

function newEvaluation(employeeId) {
    showNotification('جاري فتح نموذج التقييم الجديد...', 'info');
    openEvaluationModal();
}

function generateReport(employeeId) {
    showNotification('جاري إنشاء التقرير...', 'info');
    setTimeout(() => {
        showNotification('تم إنشاء التقرير بنجاح', 'success');
    }, 2000);
}

function createImprovementPlan(employeeId) {
    showNotification('جاري إنشاء خطة التحسين...', 'info');
    setTimeout(() => {
        showNotification('تم إنشاء خطة التحسين بنجاح', 'success');
    }, 2000);
}

// Export functions for global access
window.openEvaluationModal = openEvaluationModal;
window.closeEvaluationModal = closeEvaluationModal;
window.openGoalModal = openGoalModal;
window.saveEvaluation = saveEvaluation;
window.viewEmployeeDetails = viewEmployeeDetails;
window.newEvaluation = newEvaluation;
window.generateReport = generateReport;
window.createImprovementPlan = createImprovementPlan;

