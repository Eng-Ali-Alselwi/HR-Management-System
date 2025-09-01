// Rewards System Page JavaScript

// Modal functions
function openRewardModal() {
    const modal = document.getElementById('rewardModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Animate modal
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }
}

function closeRewardModal() {
    const modal = document.getElementById('rewardModal');
    if (modal) {
        modal.classList.remove('active');
        
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
        
        // Reset form
        const form = document.getElementById('rewardForm');
        if (form) {
            form.reset();
        }
    }
}

function openRewardCategoryModal() {
    // Implementation for reward category modal
    showNotification('سيتم إضافة هذه الميزة قريباً', 'info');
}

function openRuleModal() {
    // Implementation for rule modal
    showNotification('سيتم إضافة هذه الميزة قريباً', 'info');
}

function saveReward() {
    const form = document.getElementById('rewardForm');
    if (form && form.checkValidity()) {
        // Here you would typically send the data to the server
        showNotification('تم منح المكافأة بنجاح', 'success');
        closeRewardModal();
        form.reset();
    } else if (form) {
        form.reportValidity();
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('rewardModal');
    if (event.target === modal) {
        closeRewardModal();
    }
}

// Notification function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Reward distribution functionality
function distributeRewards(category) {
    showNotification(`جاري توزيع مكافآت ${category}...`, 'info');
    
    // Simulate API call
    setTimeout(() => {
        showNotification(`تم توزيع مكافآت ${category} بنجاح`, 'success');
    }, 2000);
}

function distributeRewards() {
    // Implementation for distributing all rewards
    showNotification('جاري توزيع جميع المكافآت...', 'info');
    setTimeout(() => {
        showNotification('تم توزيع المكافآت بنجاح', 'success');
    }, 2000);
}

function generateReport() {
    // Implementation for generating reports
    showNotification('جاري إنشاء تقرير المكافآت...', 'info');
    setTimeout(() => {
        showNotification('تم إنشاء التقرير بنجاح', 'success');
    }, 2000);
}

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const tableRows = document.querySelectorAll('.table tbody tr');
            
            tableRows.forEach(row => {
                const employeeName = row.cells[4]?.textContent.toLowerCase() || '';
                const rewardType = row.cells[3]?.textContent.toLowerCase() || '';
                const amount = row.cells[2]?.textContent.toLowerCase() || '';
                
                if (employeeName.includes(searchTerm) || rewardType.includes(searchTerm) || amount.includes(searchTerm)) {
                    row.style.display = 'table-row';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
    
    // Filter functionality
    const filterSelects = document.querySelectorAll('.filters select');
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            // Implement filter logic here
            console.log('Filter changed:', this.value);
        });
    });
});

// Reward calculation based on performance
function calculateReward(performance, baseAmount) {
    let multiplier = 1;
    
    if (performance >= 4.5) {
        multiplier = 1.5; // 50% bonus for excellent performance
    } else if (performance >= 4.0) {
        multiplier = 1.25; // 25% bonus for good performance
    } else if (performance >= 3.5) {
        multiplier = 1.0; // Standard amount
    } else if (performance >= 3.0) {
        multiplier = 0.75; // 25% reduction for below average
    } else {
        multiplier = 0.5; // 50% reduction for poor performance
    }
    
    return Math.round(baseAmount * multiplier);
}

// Set current date for reward form
function setCurrentDate() {
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.querySelector('input[type="date"]');
    if (dateInput) {
        dateInput.value = today;
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    setCurrentDate();
});

// Export functions for global access
window.openRewardModal = openRewardModal;
window.closeRewardModal = closeRewardModal;
window.openRewardCategoryModal = openRewardCategoryModal;
window.openRuleModal = openRuleModal;
window.saveReward = saveReward;
window.distributeRewards = distributeRewards;
window.generateReport = generateReport;
