// Dashboard JavaScript Functions

// Employee Modal Functions
function openAddEmployeeModal() {
    const modal = document.getElementById('addEmployeeModal');
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function closeAddEmployeeModal() {
    const modal = document.getElementById('addEmployeeModal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        document.getElementById('addEmployeeForm').reset();
    }, 300);
}

// Training Modal Functions
function openAddTrainingModal() {
    const modal = document.getElementById('addTrainingModal');
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function closeAddTrainingModal() {
    const modal = document.getElementById('addTrainingModal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        document.getElementById('addTrainingForm').reset();
    }, 300);
}

// Search Functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.trim().toLowerCase();
            if (searchTerm.length > 0) {
                // In a real application, this would search across the system
                console.log('Searching for:', searchTerm);
                showNotification(`جاري البحث عن: ${searchTerm}`, 'info');
            }
        });

        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const searchTerm = e.target.value.trim();
                if (searchTerm.length > 0) {
                    // Perform search action
                    performSearch(searchTerm);
                }
            }
        });
    }
}

function performSearch(searchTerm) {
    // Simulate search functionality
    showNotification(`تم العثور على نتائج لـ: ${searchTerm}`, 'success');
    
    // In a real application, this would:
    // 1. Search employees
    // 2. Search training courses
    // 3. Search reports
    // 4. Display results in a modal or new page
}

// Form Handling Functions
function handleAddEmployee(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const employeeData = Object.fromEntries(formData.entries());
    
    // Validate form
    if (!validateEmployeeForm(employeeData)) {
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Generate unique ID
        employeeData.id = generateId();
        employeeData.createdAt = new Date().toISOString();
        employeeData.status = 'نشط';
        
        // In a real application, you would send this data to your backend
        console.log('New Employee Data:', employeeData);
        
        // Show success notification
        showNotification('تم إضافة الموظف بنجاح!', 'success');
        
        // Close modal
        closeAddEmployeeModal();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Update stats (in a real app, this would be updated from the backend)
        updateEmployeeStats();
        
    }, 1500);
}

function handleAddTraining(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const trainingData = Object.fromEntries(formData.entries());
    
    // Validate form
    if (!validateTrainingForm(trainingData)) {
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Generate unique ID
        trainingData.id = generateId();
        trainingData.createdAt = new Date().toISOString();
        trainingData.status = 'مفتوح للتسجيل';
        trainingData.enrolledCount = 0;
        
        // In a real application, you would send this data to your backend
        console.log('New Training Course Data:', trainingData);
        
        // Show success notification
        showNotification('تم إضافة الدورة التدريبية بنجاح!', 'success');
        
        // Close modal
        closeAddTrainingModal();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Update stats (in a real app, this would be updated from the backend)
        updateTrainingStats();
        
    }, 1500);
}

// Validation Functions
function validateEmployeeForm(data) {
    const errors = [];
    
    if (!data.employeeName || data.employeeName.trim().length < 3) {
        errors.push('الاسم يجب أن يكون 3 أحرف على الأقل');
    }
    
    if (!data.employeeEmail || !isValidEmail(data.employeeEmail)) {
        errors.push('البريد الإلكتروني غير صحيح');
    }
    
    if (!data.employeePhone || data.employeePhone.trim().length < 10) {
        errors.push('رقم الهاتف غير صحيح');
    }
    
    if (!data.employeePosition) {
        errors.push('يجب اختيار المنصب الوظيفي');
    }
    
    if (!data.employeeDepartment) {
        errors.push('يجب اختيار القسم');
    }
    
    if (!data.employeeSalary || data.employeeSalary <= 0) {
        errors.push('الراتب يجب أن يكون أكبر من صفر');
    }
    
    if (!data.employeeHireDate) {
        errors.push('يجب تحديد تاريخ التعيين');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return false;
    }
    
    return true;
}

function validateTrainingForm(data) {
    const errors = [];
    
    if (!data.courseName || data.courseName.trim().length < 3) {
        errors.push('اسم الدورة يجب أن يكون 3 أحرف على الأقل');
    }
    
    if (!data.courseDescription || data.courseDescription.trim().length < 10) {
        errors.push('وصف الدورة يجب أن يكون 10 أحرف على الأقل');
    }
    
    if (!data.courseInstructor || data.courseInstructor.trim().length < 2) {
        errors.push('اسم المدرب غير صحيح');
    }
    
    if (!data.courseDuration || data.courseDuration <= 0) {
        errors.push('مدة الدورة يجب أن تكون أكبر من صفر');
    }
    
    if (!data.courseStartDate) {
        errors.push('يجب تحديد تاريخ البداية');
    }
    
    if (!data.courseEndDate) {
        errors.push('يجب تحديد تاريخ النهاية');
    }
    
    if (data.courseStartDate && data.courseEndDate) {
        const startDate = new Date(data.courseStartDate);
        const endDate = new Date(data.courseEndDate);
        if (endDate <= startDate) {
            errors.push('تاريخ النهاية يجب أن يكون بعد تاريخ البداية');
        }
    }
    
    if (!data.courseCapacity || data.courseCapacity <= 0) {
        errors.push('السعة القصوى يجب أن تكون أكبر من صفر');
    }
    
    if (!data.courseType) {
        errors.push('يجب اختيار نوع الدورة');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return false;
    }
    
    return true;
}

// Utility Functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function updateEmployeeStats() {
    // In a real application, this would fetch updated stats from the backend
    const totalEmployeesElement = document.querySelector('.stat-card:nth-child(1) .stat-value');
    const activeEmployeesElement = document.querySelector('.stat-card:nth-child(2) .stat-value');
    
    if (totalEmployeesElement) {
        const currentTotal = parseInt(totalEmployeesElement.textContent);
        totalEmployeesElement.textContent = currentTotal + 1;
    }
    
    if (activeEmployeesElement) {
        const currentActive = parseInt(activeEmployeesElement.textContent);
        activeEmployeesElement.textContent = currentActive + 1;
    }
}

function updateTrainingStats() {
    // In a real application, this would fetch updated stats from the backend
    const trainingEmployeesElement = document.querySelector('.stat-card:nth-child(3) .stat-value');
    
    if (trainingEmployeesElement) {
        const currentTraining = parseInt(trainingEmployeesElement.textContent);
        trainingEmployeesElement.textContent = currentTraining + 1;
    }
}

// Close modals when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    // Initialize search functionality
    initializeSearch();
    
    // Close employee modal when clicking outside
    document.getElementById('addEmployeeModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeAddEmployeeModal();
        }
    });
    
    // Close training modal when clicking outside
    document.getElementById('addTrainingModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeAddTrainingModal();
        }
    });
    
    // Close modals with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAddEmployeeModal();
            closeAddTrainingModal();
        }
    });
});

// Export functions for global access
window.openAddEmployeeModal = openAddEmployeeModal;
window.closeAddEmployeeModal = closeAddEmployeeModal;
window.openAddTrainingModal = openAddTrainingModal;
window.closeAddTrainingModal = closeAddTrainingModal;
window.handleAddEmployee = handleAddEmployee;
window.handleAddTraining = handleAddTraining;
