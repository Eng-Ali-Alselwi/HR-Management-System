// Employee Management JavaScript

// Modal Functions
function showAddEmployeeModal() {
    const modal = document.getElementById('addEmployeeModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Animate modal
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function closeAddEmployeeModal() {
    const modal = document.getElementById('addEmployeeModal');
    modal.classList.remove('active');
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
    
    // Reset form
    document.getElementById('addEmployeeForm').reset();
}

// Export Employees Function
function exportEmployees() {
    showNotification('جاري تصدير بيانات الموظفين...', 'info');
    setTimeout(() => {
        showNotification('تم تصدير البيانات بنجاح', 'success');
    }, 2000);
}

// Import Employees Function
function importEmployees() {
    showNotification('جاري استيراد بيانات الموظفين...', 'info');
    setTimeout(() => {
        showNotification('تم استيراد البيانات بنجاح', 'success');
    }, 2000);
}

// Generate Report Function
function generateReport() {
    showNotification('جاري إنشاء التقرير...', 'info');
    setTimeout(() => {
        showNotification('تم إنشاء التقرير بنجاح', 'success');
    }, 2000);
}

// Handle Add Employee Form
document.addEventListener('DOMContentLoaded', function() {
    const addEmployeeForm = document.getElementById('addEmployeeForm');
    if (addEmployeeForm) {
        addEmployeeForm.addEventListener('submit', handleAddEmployee);
    }
    
    // Initialize filter dropdown
    initializeFilterDropdown();
    
    // Close modal when clicking outside
    const modal = document.getElementById('addEmployeeModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeAddEmployeeModal();
            }
        });
    }
});

function handleAddEmployee(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const employeeData = Object.fromEntries(formData);
    
    // Validate form
    if (!validateEmployeeForm(employeeData)) {
        return;
    }
    
    // Show loading
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Generate employee ID
        const employeeId = generateEmployeeId();
        
        // Add employee to table
        addEmployeeToTable({
            ...employeeData,
            id: employeeId,
            status: 'active',
            avatar: 'https://via.placeholder.com/32x32'
        });
        
        showNotification('تم إضافة الموظف بنجاح', 'success');
        closeAddEmployeeModal();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function validateEmployeeForm(data) {
    const requiredFields = ['empFirstName', 'empLastName', 'empEmail', 'empPhone', 'empDepartment', 'empPosition', 'empSalary', 'empStartDate'];
    
    for (let field of requiredFields) {
        if (!data[field] || data[field].trim() === '') {
            showNotification(`يرجى ملء حقل ${getFieldLabel(field)}`, 'error');
            return false;
        }
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.empEmail)) {
        showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
        return false;
    }
    
    // Validate phone
    const phoneRegex = /^[0-9+\-\s()]+$/;
    if (!phoneRegex.test(data.empPhone)) {
        showNotification('يرجى إدخال رقم هاتف صحيح', 'error');
        return false;
    }
    
    // Validate salary
    if (isNaN(data.empSalary) || parseFloat(data.empSalary) <= 0) {
        showNotification('يرجى إدخال راتب صحيح', 'error');
        return false;
    }
    
    return true;
}

function getFieldLabel(fieldName) {
    const labels = {
        empFirstName: 'الاسم الأول',
        empLastName: 'الاسم الأخير',
        empEmail: 'البريد الإلكتروني',
        empPhone: 'رقم الهاتف',
        empDepartment: 'القسم',
        empPosition: 'المنصب',
        empSalary: 'الراتب',
        empStartDate: 'تاريخ بداية العمل'
    };
    return labels[fieldName] || fieldName;
}

function generateEmployeeId() {
    const existingIds = Array.from(document.querySelectorAll('.employees-table tbody tr'))
        .map(row => row.cells[7].textContent.trim())
        .filter(id => id.startsWith('#EMP'))
        .map(id => parseInt(id.replace('#EMP', '')))
        .sort((a, b) => b - a);
    
    const nextId = existingIds.length > 0 ? existingIds[0] + 1 : 1;
    return `#EMP${nextId.toString().padStart(3, '0')}`;
}

function addEmployeeToTable(employee) {
    const tbody = document.querySelector('.employees-table tbody');
    const row = document.createElement('tr');
    
    const departmentNames = {
        hr: 'الموارد البشرية',
        social_security: 'الضمان الاجتماعي',
        protection: 'الحماية',
        rehabilitation: 'التأهيل الشامل',
        performance: 'الأداء الوظيفي'
    };
    
    const statusNames = {
        active: 'نشط',
        vacation: 'في إجازة',
        training: 'في تدريب',
        inactive: 'غير نشط'
    };
    
    row.innerHTML = `
        <td>
            <div class="action-buttons">
                <button class="action-btn view-btn" title="عرض الملف">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="action-btn edit-btn" title="تعديل">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete-btn" title="حذف" onclick="deleteEmployee(this)">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </td>
        <td>
            <span class="status-badge status-${employee.status}">${statusNames[employee.status]}</span>
        </td>
        <td>${formatDate(employee.empStartDate)}</td>
        <td>${departmentNames[employee.empDepartment]}</td>
        <td>${employee.empPosition}</td>
        <td>${employee.empEmail}</td>
        <td>
            <div class="employee-info">
                <img src="${employee.avatar}" alt="صورة الموظف" class="employee-avatar">
                <span>${employee.empFirstName} ${employee.empLastName}</span>
            </div>
        </td>
        <td>${employee.id}</td>
    `;
    
    // Add animation
    row.style.opacity = '0';
    row.style.transform = 'translateY(20px)';
    tbody.insertBefore(row, tbody.firstChild);
    
    setTimeout(() => {
        row.style.transition = 'all 0.3s ease';
        row.style.opacity = '1';
        row.style.transform = 'translateY(0)';
    }, 100);
    
    // Update stats
    updateEmployeeStats();
}

function deleteEmployee(button) {
    if (confirm('هل أنت متأكد من حذف هذا الموظف؟')) {
        const row = button.closest('tr');
        const employeeName = row.querySelector('.employee-info span').textContent;
        
        // Animate out
        row.style.transition = 'all 0.3s ease';
        row.style.opacity = '0';
        row.style.transform = 'translateX(100%)';
        
        setTimeout(() => {
            row.remove();
            updateEmployeeStats();
            showNotification(`تم حذف الموظف ${employeeName} بنجاح`, 'success');
        }, 300);
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        calendar: 'islamic'
    };
    return date.toLocaleDateString('ar-SA', options);
}

function updateEmployeeStats() {
    const rows = document.querySelectorAll('.employees-table tbody tr');
    const totalEmployees = rows.length;
    
    let activeEmployees = 0;
    let newEmployees = 0;
    
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    rows.forEach(row => {
        const status = row.querySelector('.status-badge').textContent.trim();
        if (status === 'نشط') {
            activeEmployees++;
        }
        
        // Check if employee was hired this month
        const startDateText = row.cells[2].textContent.trim();
        // This is a simplified check - in a real app you'd parse the Arabic date properly
        if (startDateText.includes('2024')) {
            newEmployees++;
        }
    });
    
    // Update stat cards
    const statCards = document.querySelectorAll('.employee-stats .stat-card');
    if (statCards[0]) {
        statCards[0].querySelector('h3').textContent = totalEmployees;
    }
    if (statCards[1]) {
        statCards[1].querySelector('h3').textContent = activeEmployees;
    }
    if (statCards[2]) {
        statCards[2].querySelector('h3').textContent = newEmployees;
    }
}

function initializeFilterDropdown() {
    const dropdown = document.querySelector('.filter-dropdown');
    if (!dropdown) return;
    
    const toggle = dropdown.querySelector('.dropdown-toggle');
    const menu = dropdown.querySelector('.dropdown-menu');
    
    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('active');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        menu.classList.remove('active');
    });
    
    // Handle filter selection
    const filterLinks = menu.querySelectorAll('a[data-filter]');
    filterLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = e.target.dataset.filter;
            filterEmployeesByDepartment(filter);
            menu.classList.remove('active');
            
            // Update button text
            toggle.innerHTML = `
                <i class="fas fa-filter"></i>
                ${e.target.textContent}
                <i class="fas fa-chevron-down"></i>
            `;
        });
    });
}

function filterEmployeesByDepartment(department) {
    const rows = document.querySelectorAll('.employees-table tbody tr');
    
    const departmentNames = {
        all: '',
        hr: 'الموارد البشرية',
        social_security: 'الضمان الاجتماعي',
        protection: 'الحماية',
        rehabilitation: 'التأهيل الشامل',
        performance: 'الأداء الوظيفي'
    };
    
    rows.forEach(row => {
        const employeeDepartment = row.cells[3].textContent.trim();
        
        if (department === 'all' || employeeDepartment === departmentNames[department]) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
    
    // Update visible count
    const visibleRows = Array.from(rows).filter(row => row.style.display !== 'none');
    showNotification(`تم العثور على ${visibleRows.length} موظف`, 'info', 2000);
}

// Add CSS for modal and additional styles
const additionalStyles = `
    .employees-content {
        padding: 2rem;
    }
    
    .employee-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1.5rem;
        margin-bottom: 2rem;
    }
    
    .employee-actions {
        display: flex;
        gap: 1rem;
        margin-bottom: 2rem;
        flex-wrap: wrap;
        align-items: center;
    }
    
    .action-btn {
        padding: 0.75rem 1.5rem;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        text-decoration: none;
        font-size: 0.9rem;
    }
    
    .action-btn.primary {
        background: var(--primary-color);
        color: var(--white);
    }
    
    .action-btn.primary:hover {
        background: #1d4ed8;
        transform: translateY(-2px);
    }
    
    .action-btn.secondary {
        background: var(--white);
        color: var(--gray-700);
        border: 1px solid var(--gray-300);
    }
    
    .action-btn.secondary:hover {
        background: var(--gray-50);
        border-color: var(--gray-400);
    }
    
    .filter-dropdown {
        position: relative;
    }
    
    .dropdown-menu {
        position: absolute;
        top: 100%;
        right: 0;
        background: var(--white);
        border: 1px solid var(--gray-200);
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        min-width: 200px;
        opacity: 0;
        visibility: hidden;
        transform: translateY(-10px);
        transition: all 0.3s ease;
        z-index: 1000;
    }
    
    .dropdown-menu.active {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }
    
    .dropdown-menu a {
        display: block;
        padding: 0.75rem 1rem;
        color: var(--gray-700);
        text-decoration: none;
        transition: all 0.3s ease;
        border-bottom: 1px solid var(--gray-100);
    }
    
    .dropdown-menu a:last-child {
        border-bottom: none;
    }
    
    .dropdown-menu a:hover {
        background: var(--gray-50);
        color: var(--primary-color);
    }
    
    .employees-table-container {
        background: var(--white);
        border-radius: 16px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        border: 1px solid var(--gray-100);
        overflow: hidden;
        margin-bottom: 2rem;
    }
    
    .employees-table {
        width: 100%;
        border-collapse: collapse;
    }
    
    .employees-table th {
        background: var(--gray-50);
        padding: 1.5rem 1rem;
        text-align: right;
        font-weight: 700;
        color: var(--gray-800);
        border-bottom: 1px solid var(--gray-200);
    }
    
    .employees-table td {
        padding: 1.5rem 1rem;
        border-bottom: 1px solid var(--gray-100);
        vertical-align: middle;
    }
    
    .employees-table tr:hover {
        background: var(--gray-50);
    }
    
    .employee-info {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    
    .employee-avatar {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        object-fit: cover;
    }
    
    .status-active {
        background: rgba(16, 185, 129, 0.1);
        color: var(--success-color);
    }
    
    .status-vacation {
        background: rgba(245, 158, 11, 0.1);
        color: var(--warning-color);
    }
    
    .status-training {
        background: rgba(139, 92, 246, 0.1);
        color: #8b5cf6;
    }
    
    .status-inactive {
        background: rgba(239, 68, 68, 0.1);
        color: var(--danger-color);
    }
    
    .stat-change.neutral {
        color: var(--gray-500);
    }
    
    /* Modal Styles */
    .modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: all 0.3s ease;
    }
    
    .modal.active {
        opacity: 1;
    }
    
    .modal-content {
        background: var(--white);
        border-radius: 16px;
        width: 90%;
        max-width: 600px;
        max-height: 90vh;
        overflow-y: auto;
        transform: scale(0.9);
        transition: all 0.3s ease;
    }
    
    .modal.active .modal-content {
        transform: scale(1);
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 2rem 2rem 1rem;
        border-bottom: 1px solid var(--gray-200);
    }
    
    .modal-header h2 {
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--gray-800);
        margin: 0;
    }
    
    .modal-close {
        background: none;
        border: none;
        font-size: 1.2rem;
        color: var(--gray-500);
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 50%;
        transition: all 0.3s ease;
    }
    
    .modal-close:hover {
        background: var(--gray-100);
        color: var(--gray-700);
    }
    
    .modal-form {
        padding: 2rem;
    }
    
    .modal-actions {
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
        margin-top: 2rem;
    }
    
    .btn-primary, .btn-secondary {
        padding: 0.75rem 1.5rem;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .btn-primary {
        background: var(--primary-color);
        color: var(--white);
    }
    
    .btn-primary:hover {
        background: #1d4ed8;
    }
    
    .btn-secondary {
        background: var(--gray-200);
        color: var(--gray-700);
    }
    
    .btn-secondary:hover {
        background: var(--gray-300);
    }
    
    @media (max-width: 768px) {
        .employee-actions {
            flex-direction: column;
            align-items: stretch;
        }
        
        .action-btn {
            justify-content: center;
        }
        
        .modal-content {
            width: 95%;
            margin: 1rem;
        }
        
        .modal-form .form-row {
            grid-template-columns: 1fr;
        }
    }
`;

// Add the styles to the document
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

