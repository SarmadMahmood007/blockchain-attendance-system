// // API Base URL
// const API_URL = 'http://localhost:3000/api';

// // ==================== TAB MANAGEMENT ====================

// function showTab(tabName) {
//     // Hide all tabs
//     document.querySelectorAll('.tab-content').forEach(tab => {
//         tab.classList.remove('active');
//     });
    
//     // Remove active class from all buttons
//     document.querySelectorAll('.tab-btn').forEach(btn => {
//         btn.classList.remove('active');
//     });
    
//     // Show selected tab
//     const targetTab = document.getElementById(tabName);
//     if (targetTab) targetTab.classList.add('active');
    
//     // Set active button
//     const activeBtn = document.querySelector(`.tab-btn[onclick="showTab('${tabName}')"]`);
//     if (activeBtn) activeBtn.classList.add('active');
    
//     // Load data
//     switch(tabName) {
//         case 'departments':
//             loadDepartments();
//             break;
//         case 'classes':
//             loadClasses();
//             loadDepartmentSelects();
//             break;
//         case 'students':
//             loadStudents();
//             loadDepartmentSelects();
//             break;
//         case 'attendance':
//             loadDepartmentSelects();
//             break;
//         case 'validation':
//             // Clear previous results
//             document.getElementById('validationResults').innerHTML = '';
//             break;
//     }
// }

// // ==================== UTILITY FUNCTIONS ====================

// function showStatus(message, type = 'success', duration = 4000) {
//     const statusEl = document.getElementById('statusMessage');
//     statusEl.innerHTML = `
//         <i data-lucide="${type === 'success' ? 'check-circle' : type === 'error' ? 'x-circle' : 'info'}"></i>
//         ${message}
//     `;
//     statusEl.className = `status-message ${type} show`;
    
//     // Re-create icons
//     lucide.createIcons();
    
//     clearTimeout(statusEl.timeout);
//     statusEl.timeout = setTimeout(() => {
//         statusEl.classList.remove('show');
//     }, duration);
// }

// function closeModal() {
//     const modal = document.getElementById('detailModal');
//     modal.classList.remove('active');
//     setTimeout(() => {
//         modal.style.display = 'none';
//     }, 300);
// }

// function createBlockchainHTML(block) {
//     return `
//         <div class="blockchain-block">
//             <div class="block-header">
//                 <i data-lucide="box"></i> Block #${block.index}
//             </div>
//             <div class="block-field">
//                 <strong>Timestamp:</strong> ${new Date(block.timestamp).toLocaleString()}
//             </div>
//             <div class="block-field">
//                 <strong>Hash:</strong> <code>${block.hash}</code>
//             </div>
//             <div class="block-field">
//                 <strong>Prev Hash:</strong> <code>${block.prevHash}</code>
//             </div>
//             <div class="block-field">
//                 <strong>Nonce:</strong> ${block.nonce}
//             </div>
//             <div class="block-field">
//                 <strong>Transaction:</strong>
//                 <pre>${JSON.stringify(block.transactions, null, 2)}</pre>
//             </div>
//         </div>
//     `;
// }

// // Loading spinner
// function showLoading(containerId) {
//     const container = document.getElementById(containerId);
//     if (container) {
//         container.innerHTML = `
//             <div style="text-align: center; padding: 3rem; color: #94a3b8;">
//                 <i data-lucide="loader-2" class="spin" style="width: 48px; height: 48px; margin-bottom: 1rem;"></i>
//                 <p>Loading...</p>
//             </div>
//         `;
//         lucide.createIcons();
//     }
// }

// function showEmpty(containerId, message = "No data found") {
//     const container = document.getElementById(containerId);
//     if (container) {
//         container.innerHTML = `
//             <div style="text-align: center; padding: 3rem; color: #94a3b8;">
//                 <i data-lucide="inbox" style="width: 48px; height: 48px; margin-bottom: 1rem; opacity: 0.5;"></i>
//                 <p>${message}</p>
//             </div>
//         `;
//         lucide.createIcons();
//     }
// }

// // ==================== DEPARTMENT FUNCTIONS ====================

// async function createDepartment() {
//     const name = document.getElementById('deptName').value.trim();
//     const btn = event.target;
    
//     if (!name) {
//         showStatus('Please enter department name', 'error');
//         return;
//     }
    
//     // Disable button
//     btn.disabled = true;
//     btn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> Creating...';
//     lucide.createIcons();
    
//     try {
//         const response = await fetch(`${API_URL}/departments`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ name })
//         });
        
//         const data = await response.json();
        
//         if (response.ok) {
//             showStatus('Department created successfully!', 'success');
//             document.getElementById('deptName').value = '';
//             loadDepartments();
//         } else {
//             showStatus(data.error || 'Failed to create department', 'error');
//         }
//     } catch (error) {
//         showStatus('Network error: ' + error.message, 'error');
//     } finally {
//         btn.disabled = false;
//         btn.innerHTML = '<i data-lucide="plus"></i> Create';
//         lucide.createIcons();
//     }
// }

// async function loadDepartments() {
//     showLoading('departmentsList');
//     try {
//         const response = await fetch(`${API_URL}/departments`);
//         const data = await response.json();
        
//         const container = document.getElementById('departmentsList');
        
//         if (data.departments?.length > 0) {
//             container.innerHTML = '';
//             data.departments.forEach(dept => {
//                 container.appendChild(createDepartmentItem(dept));
//             });
//         } else {
//             showEmpty('departmentsList', 'No departments found. Create one!');
//         }
//     } catch (error) {
//         showEmpty('departmentsList', 'Failed to load departments');
//         showStatus('Error loading departments', 'error');
//     }
// }

// function createDepartmentItem(dept) {
//     const div = document.createElement('div');
//     div.className = 'list-item';
//     div.innerHTML = `
//         <h4>
//             <i data-lucide="building-2"></i> ${dept.name}
//         </h4>
//         <p><strong>ID:</strong> <code>${dept.id}</code></p>
//         <p><strong>Classes:</strong> ${dept.classCount}</p>
//         <p><strong>Chain:</strong> ${dept.chainLength} blocks</p>
//         <div class="actions">
//             <button onclick="viewDepartmentDetails('${dept.id}')">
//                 <i data-lucide="eye"></i> View
//             </button>
//             <button onclick="updateDepartmentPrompt('${dept.id}', '${dept.name}')" class="btn-warning">
//                 <i data-lucide="edit"></i> Update
//             </button>
//             <button onclick="deleteDepartment('${dept.id}')" class="btn-danger">
//                 <i data-lucide="trash-2"></i> Delete
//             </button>
//         </div>
//     `;
//     lucide.createIcons();
//     return div;
// }

// async function searchDepartments() {
//     const name = document.getElementById('deptSearch').value.trim();
//     if (!name) {
//         showStatus('Enter a search term', 'error');
//         return;
//     }
    
//     showLoading('departmentsList');
//     try {
//         const response = await fetch(`${API_URL}/departments/search?name=${encodeURIComponent(name)}`);
//         const data = await response.json();
        
//         const container = document.getElementById('departmentsList');
//         if (data.results?.length > 0) {
//             container.innerHTML = '';
//             data.results.forEach(dept => container.appendChild(createDepartmentItem(dept)));
//         } else {
//             showEmpty('departmentsList', 'No departments match your search');
//         }
//     } catch (error) {
//         showEmpty('departmentsList');
//         showStatus('Search failed', 'error');
//     }
// }

// async function viewDepartmentDetails(id) {
//     showLoading('modalBody');
//     document.getElementById('detailModal').style.display = 'block';
//     setTimeout(() => document.getElementById('detailModal').classList.add('active'), 10);
    
//     try {
//         const response = await fetch(`${API_URL}/departments/${id}`);
//         const data = await response.json();
        
//         let html = `
//             <h2><i data-lucide="building-2"></i> ${data.name}</h2>
//             <p><strong>ID:</strong> <code>${data.id}</code></p>
//             <p><strong>Classes:</strong> ${data.classes.length}</p>
//             <h3><i data-lucide="graduation-cap"></i> Classes:</h3>
//         `;
        
//         if (data.classes.length > 0) {
//             data.classes.forEach(cls => {
//                 html += `<p>• ${cls.name} <small>(${cls.studentCount} students)</small></p>`;
//             });
//         } else {
//             html += '<p>No classes yet</p>';
//         }
        
//         html += '<h3><i data-lucide="link-2"></i> Blockchain:</h3>';
//         data.blockchain.forEach(block => html += createBlockchainHTML(block));
        
//         document.getElementById('modalBody').innerHTML = html;
//         lucide.createIcons();
//     } catch (error) {
//         document.getElementById('modalBody').innerHTML = `<p style="color: #ef4444;">Error loading details</p>`;
//     }
// }

// // Update & Delete (unchanged logic, just better UX)
// function updateDepartmentPrompt(id, currentName) {
//     const newName = prompt(`Update department name:`, currentName);
//     if (newName && newName !== currentName) updateDepartment(id, newName);
// }

// async function updateDepartment(id, name) {
//     try {
//         const res = await fetch(`${API_URL}/departments/${id}`, {
//             method: 'PUT',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ name })
//         });
//         const data = await res.json();
//         res.ok ? showStatus('Updated!', 'success') : showStatus(data.error, 'error');
//         loadDepartments();
//     } catch (err) {
//         showStatus('Update failed', 'error');
//     }
// }

// async function deleteDepartment(id) {
//     if (!confirm('Delete this department? This adds a deletion block.')) return;
//     try {
//         const res = await fetch(`${API_URL}/departments/${id}`, { method: 'DELETE' });
//         const data = await res.json();
//         res.ok ? showStatus('Deleted!', 'success') : showStatus(data.error, 'error');
//         loadDepartments();
//     } catch (err) {
//         showStatus('Delete failed', 'error');
//     }
// }

// // ==================== CLASS, STUDENT, ATTENDANCE, VALIDATION ====================

// // All other functions follow same pattern: loading states, icons, better UX

// // CLASSES
// async function createClass() {
//     const deptId = document.getElementById('classDeptSelect').value;
//     const name = document.getElementById('className').value.trim();
//     const btn = event.target;
    
//     if (!deptId || !name) {
//         showStatus('Select department and enter name', 'error');
//         return;
//     }
    
//     btn.disabled = true;
//     btn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> Creating...';
//     lucide.createIcons();
    
//     try {
//         const res = await fetch(`${API_URL}/classes`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ departmentId: deptId, name })
//         });
//         const data = await res.json();
//         if (res.ok) {
//             showStatus('Class created!', 'success');
//             document.getElementById('className').value = '';
//             loadClasses();
//         } else {
//             showStatus(data.error, 'error');
//         }
//     } catch (err) {
//         showStatus('Failed', 'error');
//     } finally {
//         btn.disabled = false;
//         btn.innerHTML = '<i data-lucide="plus"></i> Create Class';
//         lucide.createIcons();
//     }
// }

// async function loadClasses() {
//     showLoading('classesList');
//     try {
//         const res = await fetch(`${API_URL}/classes`);
//         const data = await res.json();
//         const container = document.getElementById('classesList');
//         if (data.classes?.length > 0) {
//             container.innerHTML = '';
//             data.classes.forEach(cls => container.appendChild(createClassItem(cls)));
//         } else {
//             showEmpty('classesList', 'No classes yet');
//         }
//     } catch (err) {
//         showEmpty('classesList');
//         showStatus('Load failed', 'error');
//     }
// }

// function createClassItem(cls) {
//     const div = document.createElement('div');
//     div.className = 'list-item';
//     div.innerHTML = `
//         <h4><i data-lucide="graduation-cap"></i> ${cls.name}</h4>
//         <p><strong>ID:</strong> <code>${cls.id}</code></p>
//         <p><strong>Dept:</strong> ${cls.departmentName}</p>
//         <p><strong>Students:</strong> ${cls.studentCount}</p>
//         <p><strong>Chain:</strong> ${cls.chainLength} blocks</p>
//         <div class="actions">
//             <button onclick="viewClassDetails('${cls.departmentId}', '${cls.id}')"><i data-lucide="eye"></i> View</button>
//             <button onclick="updateClassPrompt('${cls.departmentId}', '${cls.id}', '${cls.name}')" class="btn-warning"><i data-lucide="edit"></i> Update</button>
//             <button onclick="deleteClass('${cls.departmentId}', '${cls.id}')" class="btn-danger"><i data-lucide="trash-2"></i> Delete</button>
//         </div>
//     `;
//     lucide.createIcons();
//     return div;
// }

// // STUDENTS
// async function createStudent() {
//     const deptId = document.getElementById('studentDeptSelect').value;
//     const classId = document.getElementById('studentClassSelect').value;
//     const name = document.getElementById('studentName').value.trim();
//     const roll = document.getElementById('studentRoll').value.trim();
//     const btn = event.target;
    
//     if (!deptId || !classId || !name || !roll) {
//         showStatus('Fill all fields', 'error');
//         return;
//     }
    
//     btn.disabled = true;
//     btn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> Adding...';
//     lucide.createIcons();
    
//     try {
//         const res = await fetch(`${API_URL}/students`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ departmentId: deptId, classId, name, rollNumber: roll })
//         });
//         const data = await res.json();
//         if (res.ok) {
//             showStatus('Student added!', 'success');
//             document.getElementById('studentName').value = '';
//             document.getElementById('studentRoll').value = '';
//             loadStudents();
//         } else {
//             showStatus(data.error, 'error');
//         }
//     } catch (err) {
//         showStatus('Failed', 'error');
//     } finally {
//         btn.disabled = false;
//         btn.innerHTML = '<i data-lucide="user-plus"></i> Add Student';
//         lucide.createIcons();
//     }
// }

// // ATTENDANCE
// async function loadTodayAttendance() {
//     const deptId = document.getElementById('attDeptSelect').value;
//     const classId = document.getElementById('attClassSelect').value;
    
//     if (!deptId || !classId) {
//         showStatus('Select department and class', 'error');
//         return;
//     }
    
//     showLoading('attendanceList');
//     try {
//         const res = await fetch(`${API_URL}/attendance/class/${deptId}/${classId}/today`);
//         const data = await res.json();
        
//         const container = document.getElementById('attendanceList');
//         container.innerHTML = `
//             <div class="card">
//                 <h3><i data-lucide="calendar-check"></i> Today's Session - ${data.className}</h3>
//                 <p><strong>Date:</strong> ${data.date}</p>
//                 <div style="display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 0.5rem;">
//                     <span><strong>Present:</strong> ${data.present}</span>
//                     <span><strong>Absent:</strong> ${data.absent}</span>
//                     <span><strong>Leave:</strong> ${data.leave}</span>
//                     <span><strong>Not Marked:</strong> ${data.notMarked}</span>
//                 </div>
//             </div>
//             <div class="attendance-grid" id="attendanceGrid"></div>
//         `;
        
//         const grid = document.getElementById('attendanceGrid');
//         data.attendance.forEach(att => {
//             const card = document.createElement('div');
//             card.className = 'attendance-card';
//             card.innerHTML = `
//                 <h5>${att.studentName}</h5>
//                 <p>Roll: ${att.rollNumber}</p>
//                 <p>Status: <span class="status-badge status-${att.status.toLowerCase().replace(' ', '-')}">${att.status}</span></p>
//                 <div class="status-buttons">
//                     <button class="btn-success" onclick="markAttendance('${deptId}', '${classId}', '${att.studentId}', 'Present')">
//                         <i data-lucide="check"></i> Present
//                     </button>
//                     <button class="btn-danger" onclick="markAttendance('${deptId}', '${classId}', '${att.studentId}', 'Absent')">
//                         <i data-lucide="x"></i> Absent
//                     </button>
//                     <button class="btn-warning" onclick="markAttendance('${deptId}', '${classId}', '${att.studentId}', 'Leave')">
//                         <i data-lucide="clock"></i> Leave
//                     </button>
//                 </div>
//             `;
//             grid.appendChild(card);
//         });
//         lucide.createIcons();
//     } catch (err) {
//         showEmpty('attendanceList', 'Failed to load attendance');
//         showStatus('Error', 'error');
//     }
// }

// async function markAttendance(deptId, classId, studentId, status) {
//     const btn = event.target;
//     const original = btn.innerHTML;
//     btn.disabled = true;
//     btn.innerHTML = '<i data-lucide="loader-2" class="spin"></i>';
//     lucide.createIcons();
    
//     try {
//         const res = await fetch(`${API_URL}/attendance/${deptId}/${classId}/${studentId}`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ status, markedBy: 'Admin' })
//         });
//         const data = await res.json();
//         if (res.ok) {
//             showStatus(`Marked as ${status}!`, 'success');
//             loadTodayAttendance();
//         } else {
//             showStatus(data.error, 'error');
//         }
//     } catch (err) {
//         showStatus('Failed', 'error');
//     } finally {
//         btn.disabled = false;
//         btn.innerHTML = original;
//         lucide.createIcons();
//     }
// }

// // VALIDATION
// async function validateSystem() {
//     const btn = event.target;
//     btn.disabled = true;
//     btn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> Validating...';
//     lucide.createIcons();
    
//     showStatus('Running full system validation...', 'info');
//     showLoading('validationResults');
    
//     try {
//         const res = await fetch(`${API_URL}/attendance/validate/system`);
//         const data = await res.json();
//         const container = document.getElementById('validationResults');
        
//         container.innerHTML = `
//             <div class="card ${data.systemValid ? '' : 'invalid'}">
//                 <h3><i data-lucide="${data.systemValid ? 'shield-check' : 'shield-alert'}"></i> 
//                     System ${data.systemValid ? 'VALID' : 'INVALID'}
//                 </h3>
//                 <p><strong>Status:</strong> ${data.systemValid ? 'All chains intact' : 'Tampering detected'}</p>
//             </div>
//         `;
        
//         ['departmentResults', 'classResults', 'studentResults'].forEach(type => {
//             if (data.validation[type].length > 0) {
//                 const card = document.createElement('div');
//                 card.className = 'card';
//                 card.innerHTML = `<h3>${type.replace('Results', '')} Chains</h3>`;
//                 data.validation[type].forEach(r => {
//                     card.innerHTML += `
//                         <div class="validation-result ${r.valid ? '' : 'invalid'}">
//                             <h5>${r.valid ? '' : ''} ${r[`${type.replace('Results', '')}Name`] || 'Unknown'}</h5>
//                             <p>${r.message}</p>
//                         </div>
//                     `;
//                 });
//                 container.appendChild(card);
//             }
//         });
        
//         showStatus(data.systemValid ? 'System is secure!' : 'Tampering found!', data.systemValid ? 'success' : 'error');
//     } catch (err) {
//         showEmpty('validationResults', 'Validation failed');
//         showStatus('Error', 'error');
//     } finally {
//         btn.disabled = false;
//         btn.innerHTML = '<i data-lucide="scan"></i> Run Full Validation';
//         lucide.createIcons();
//     }
// }

// // ==================== INITIALIZATION ====================

// window.addEventListener('DOMContentLoaded', () => {
//     console.log('Block-Attend System Loaded');
//     lucide.createIcons();
    
//     // Auto-load departments
//     loadDepartments();
//     loadDepartmentSelects();
    
//     // Add spinning animation
//     const style = document.createElement('style');
//     style.textContent = `
//         @keyframes spin {
//             from { transform: rotate(0deg); }
//             to { transform: rotate(360deg); }
//         }
//         .spin { animation: spin 1s linear infinite; }
//     `;
//     document.head.appendChild(style);
// });


// API Base URL
const API_URL = 'http://localhost:3000/api';

// ==================== NAVIGATION ====================

function showTab(tabName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(tabName);
    if (targetSection) targetSection.classList.add('active');
    
    // Set active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.getAttribute('data-tab') === tabName) {
            item.classList.add('active');
        }
    });
    
    // Update page title
    const titles = {
        'departments': 'Department Management',
        'classes': 'Class Management',
        'students': 'Student Management',
        'attendance': 'Attendance Tracking',
        'validation': 'Blockchain Validation'
    };
    document.getElementById('pageTitle').textContent = titles[tabName] || 'Dashboard';
    
    // Load data based on tab
    switch(tabName) {
        case 'departments':
            loadDepartments();
            break;
        case 'classes':
            loadClasses();
            loadDepartmentSelects();
            break;
        case 'students':
            loadStudents();
            loadDepartmentSelects();
            break;
        case 'attendance':
            loadDepartmentSelects();
            break;
        case 'validation':
            document.getElementById('validationResults').innerHTML = '';
            document.getElementById('blockchainView').innerHTML = '';
            break;
    }
}

// ==================== UTILITY FUNCTIONS ====================

function showStatus(message, type = 'success', duration = 4000) {
    const toast = document.getElementById('statusMessage');
    const iconMap = {
        'success': 'check-circle',
        'error': 'x-circle',
        'info': 'info'
    };
    
    toast.innerHTML = `
        <i data-lucide="${iconMap[type]}"></i>
        ${message}
    `;
    toast.className = `toast ${type} show`;
    
    lucide.createIcons();
    
    clearTimeout(toast.timeout);
    toast.timeout = setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

function showLoading(containerId) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = `
            <div class="loading-spinner">
                <i data-lucide="loader-2"></i>
                <p>Loading...</p>
            </div>
        `;
        lucide.createIcons();
    }
}

function showEmpty(containerId, message = "No data found") {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = `
            <div class="empty-state">
                <i data-lucide="inbox"></i>
                <p>${message}</p>
            </div>
        `;
        lucide.createIcons();
    }
}

function closeModal() {
    const modal = document.getElementById('detailModal');
    modal.classList.remove('active');
}

function createBlockchainHTML(block) {
    return `
        <div class="blockchain-block">
            <div class="block-header">
                <i data-lucide="box"></i> Block #${block.index}
            </div>
            <div class="block-field">
                <strong>Timestamp:</strong> ${new Date(block.timestamp).toLocaleString()}
            </div>
            <div class="block-field">
                <strong>Hash:</strong>
                <code>${block.hash}</code>
            </div>
            <div class="block-field">
                <strong>Previous Hash:</strong>
                <code>${block.prevHash}</code>
            </div>
            <div class="block-field">
                <strong>Nonce:</strong> ${block.nonce}
            </div>
            <div class="block-field">
                <strong>Transaction:</strong>
                <pre>${JSON.stringify(block.transactions, null, 2)}</pre>
            </div>
        </div>
    `;
}

// ==================== DEPARTMENT FUNCTIONS ====================

async function createDepartment() {
    const name = document.getElementById('deptName').value.trim();
    const btn = event.target;
    
    if (!name) {
        showStatus('Please enter department name', 'error');
        return;
    }
    
    btn.disabled = true;
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i data-lucide="loader-2"></i> Creating...';
    lucide.createIcons();
    
    try {
        const response = await fetch(`${API_URL}/departments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showStatus('Department created successfully!', 'success');
            document.getElementById('deptName').value = '';
            loadDepartments();
        } else {
            showStatus(data.error || 'Failed to create department', 'error');
        }
    } catch (error) {
        showStatus('Network error: ' + error.message, 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = originalHTML;
        lucide.createIcons();
    }
}

async function loadDepartments() {
    showLoading('departmentsList');
    try {
        const response = await fetch(`${API_URL}/departments`);
        const data = await response.json();
        
        const container = document.getElementById('departmentsList');
        
        if (data.departments?.length > 0) {
            container.innerHTML = '';
            data.departments.forEach(dept => {
                container.appendChild(createDepartmentCard(dept));
            });
        } else {
            showEmpty('departmentsList', 'No departments found. Create one!');
        }
    } catch (error) {
        showEmpty('departmentsList', 'Failed to load departments');
        showStatus('Error loading departments', 'error');
    }
}

function createDepartmentCard(dept) {
    const div = document.createElement('div');
    div.className = 'data-card';
    div.innerHTML = `
        <h4>
            <i data-lucide="building"></i> ${dept.name}
        </h4>
        <p><strong>ID:</strong> <code>${dept.id}</code></p>
        <p><strong>Classes:</strong> ${dept.classCount}</p>
        <p><strong>Blockchain:</strong> ${dept.chainLength} blocks</p>
        <div class="actions">
            <button onclick="viewDepartmentDetails('${dept.id}')" class="btn-outline">
                <i data-lucide="eye"></i> View
            </button>
            <button onclick="updateDepartmentPrompt('${dept.id}', '${dept.name}')" class="btn-warning">
                <i data-lucide="edit-3"></i> Update
            </button>
            <button onclick="deleteDepartment('${dept.id}')" class="btn-danger">
                <i data-lucide="trash-2"></i> Delete
            </button>
        </div>
    `;
    lucide.createIcons();
    return div;
}

async function searchDepartments() {
    const name = document.getElementById('deptSearch').value.trim();
    if (!name) {
        showStatus('Enter a search term', 'error');
        return;
    }
    
    showLoading('departmentsList');
    try {
        const response = await fetch(`${API_URL}/departments/search?name=${encodeURIComponent(name)}`);
        const data = await response.json();
        
        const container = document.getElementById('departmentsList');
        if (data.results?.length > 0) {
            container.innerHTML = '';
            data.results.forEach(dept => container.appendChild(createDepartmentCard(dept)));
        } else {
            showEmpty('departmentsList', 'No departments match your search');
        }
    } catch (error) {
        showEmpty('departmentsList');
        showStatus('Search failed', 'error');
    }
}

async function viewDepartmentDetails(id) {
    showLoading('modalBody');
    const modal = document.getElementById('detailModal');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10);
    
    try {
        const response = await fetch(`${API_URL}/departments/${id}`);
        const data = await response.json();
        
        let html = `
            <h2><i data-lucide="building"></i> ${data.name}</h2>
            <p><strong>ID:</strong> <code>${data.id}</code></p>
            <p><strong>Classes:</strong> ${data.classes.length}</p>
            <h3><i data-lucide="book-open"></i> Classes</h3>
        `;
        
        if (data.classes.length > 0) {
            data.classes.forEach(cls => {
                html += `<p>• ${cls.name} <small>(${cls.studentCount} students)</small></p>`;
            });
        } else {
            html += '<p>No classes yet</p>';
        }
        
        html += '<h3><i data-lucide="link"></i> Blockchain</h3>';
        data.blockchain.forEach(block => html += createBlockchainHTML(block));
        
        document.getElementById('modalBody').innerHTML = html;
        lucide.createIcons();
    } catch (error) {
        document.getElementById('modalBody').innerHTML = `<p style="color: var(--danger);">Error loading details</p>`;
    }
}

function updateDepartmentPrompt(id, currentName) {
    const newName = prompt(`Update department name:`, currentName);
    if (newName && newName !== currentName) updateDepartment(id, newName);
}

async function updateDepartment(id, name) {
    try {
        const res = await fetch(`${API_URL}/departments/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name })
        });
        const data = await res.json();
        res.ok ? showStatus('Updated successfully!', 'success') : showStatus(data.error, 'error');
        loadDepartments();
    } catch (err) {
        showStatus('Update failed', 'error');
    }
}

async function deleteDepartment(id) {
    if (!confirm('Delete this department? This adds a deletion block.')) return;
    try {
        const res = await fetch(`${API_URL}/departments/${id}`, { method: 'DELETE' });
        const data = await res.json();
        res.ok ? showStatus('Deleted successfully!', 'success') : showStatus(data.error, 'error');
        loadDepartments();
    } catch (err) {
        showStatus('Delete failed', 'error');
    }
}

// ==================== DEPARTMENT SELECT LOADERS ====================

async function loadDepartmentSelects() {
    try {
        const response = await fetch(`${API_URL}/departments`);
        const data = await response.json();
        
        const selects = [
            'classDeptSelect',
            'studentDeptSelect',
            'attDeptSelect'
        ];
        
        selects.forEach(selectId => {
            const select = document.getElementById(selectId);
            if (select) {
                select.innerHTML = '<option value="">Select Department</option>';
                if (data.departments) {
                    data.departments.forEach(dept => {
                        const option = document.createElement('option');
                        option.value = dept.id;
                        option.textContent = dept.name;
                        select.appendChild(option);
                    });
                }
            }
        });
    } catch (error) {
        console.error('Failed to load department selects:', error);
    }
}

// ==================== CLASS FUNCTIONS ====================

async function createClass() {
    const deptId = document.getElementById('classDeptSelect').value;
    const name = document.getElementById('className').value.trim();
    const btn = event.target;
    
    if (!deptId || !name) {
        showStatus('Select department and enter name', 'error');
        return;
    }
    
    btn.disabled = true;
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i data-lucide="loader-2"></i> Creating...';
    lucide.createIcons();
    
    try {
        const res = await fetch(`${API_URL}/classes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ departmentId: deptId, name })
        });
        const data = await res.json();
        if (res.ok) {
            showStatus('Class created successfully!', 'success');
            document.getElementById('className').value = '';
            loadClasses();
        } else {
            showStatus(data.error, 'error');
        }
    } catch (err) {
        showStatus('Failed to create class', 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = originalHTML;
        lucide.createIcons();
    }
}

async function loadClasses() {
    showLoading('classesList');
    try {
        const res = await fetch(`${API_URL}/classes`);
        const data = await res.json();
        const container = document.getElementById('classesList');
        if (data.classes?.length > 0) {
            container.innerHTML = '';
            data.classes.forEach(cls => container.appendChild(createClassCard(cls)));
        } else {
            showEmpty('classesList', 'No classes found');
        }
    } catch (err) {
        showEmpty('classesList');
        showStatus('Failed to load classes', 'error');
    }
}

function createClassCard(cls) {
    const div = document.createElement('div');
    div.className = 'data-card';
    div.innerHTML = `
        <h4><i data-lucide="book-open"></i> ${cls.name}</h4>
        <p><strong>ID:</strong> <code>${cls.id}</code></p>
        <p><strong>Department:</strong> ${cls.departmentName}</p>
        <p><strong>Students:</strong> ${cls.studentCount}</p>
        <p><strong>Blockchain:</strong> ${cls.chainLength} blocks</p>
        <div class="actions">
            <button onclick="viewClassDetails('${cls.departmentId}', '${cls.id}')" class="btn-outline">
                <i data-lucide="eye"></i> View
            </button>
            <button onclick="updateClassPrompt('${cls.departmentId}', '${cls.id}', '${cls.name}')" class="btn-warning">
                <i data-lucide="edit-3"></i> Update
            </button>
            <button onclick="deleteClass('${cls.departmentId}', '${cls.id}')" class="btn-danger">
                <i data-lucide="trash-2"></i> Delete
            </button>
        </div>
    `;
    lucide.createIcons();
    return div;
}

async function searchClasses() {
    const name = document.getElementById('classSearch').value.trim();
    if (!name) {
        showStatus('Enter search term', 'error');
        return;
    }
    
    showLoading('classesList');
    try {
        const res = await fetch(`${API_URL}/classes/search?name=${encodeURIComponent(name)}`);
        const data = await res.json();
        const container = document.getElementById('classesList');
        if (data.results?.length > 0) {
            container.innerHTML = '';
            data.results.forEach(cls => container.appendChild(createClassCard(cls)));
        } else {
            showEmpty('classesList', 'No classes match your search');
        }
    } catch (err) {
        showEmpty('classesList');
        showStatus('Search failed', 'error');
    }
}

async function viewClassDetails(deptId, classId) {
    showLoading('modalBody');
    const modal = document.getElementById('detailModal');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10);
    
    try {
        const res = await fetch(`${API_URL}/classes/${deptId}/${classId}`);
        const data = await res.json();
        
        let html = `
            <h2><i data-lucide="book-open"></i> ${data.name}</h2>
            <p><strong>ID:</strong> <code>${data.id}</code></p>
            <p><strong>Department:</strong> ${data.departmentName}</p>
            <p><strong>Students:</strong> ${data.students.length}</p>
            <h3><i data-lucide="users"></i> Students</h3>
        `;
        
        if (data.students.length > 0) {
            data.students.forEach(student => {
                html += `<p>• ${student.name} (${student.rollNumber})</p>`;
            });
        } else {
            html += '<p>No students yet</p>';
        }
        
        html += '<h3><i data-lucide="link"></i> Blockchain</h3>';
        data.blockchain.forEach(block => html += createBlockchainHTML(block));
        
        document.getElementById('modalBody').innerHTML = html;
        lucide.createIcons();
    } catch (err) {
        document.getElementById('modalBody').innerHTML = `<p style="color: var(--danger);">Error loading details</p>`;
    }
}

function updateClassPrompt(deptId, classId, currentName) {
    const newName = prompt('Update class name:', currentName);
    if (newName && newName !== currentName) updateClass(deptId, classId, newName);
}

async function updateClass(deptId, classId, name) {
    try {
        const res = await fetch(`${API_URL}/classes/${deptId}/${classId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name })
        });
        const data = await res.json();
        res.ok ? showStatus('Updated!', 'success') : showStatus(data.error, 'error');
        loadClasses();
    } catch (err) {
        showStatus('Update failed', 'error');
    }
}

async function deleteClass(deptId, classId) {
    if (!confirm('Delete this class? This adds a deletion block.')) return;
    try {
        const res = await fetch(`${API_URL}/classes/${deptId}/${classId}`, { method: 'DELETE' });
        const data = await res.json();
        res.ok ? showStatus('Deleted!', 'success') : showStatus(data.error, 'error');
        loadClasses();
    } catch (err) {
        showStatus('Delete failed', 'error');
    }
}

// ==================== CLASS SELECT LOADERS ====================

async function loadClassesForStudent() {
    const deptId = document.getElementById('studentDeptSelect').value;
    const classSelect = document.getElementById('studentClassSelect');
    
    if (!deptId) {
        classSelect.innerHTML = '<option value="">Select Class</option>';
        return;
    }
    
    try {
        const res = await fetch(`${API_URL}/classes?departmentId=${deptId}`);
        const data = await res.json();
        
        classSelect.innerHTML = '<option value="">Select Class</option>';
        if (data.classes) {
            data.classes.forEach(cls => {
                const option = document.createElement('option');
                option.value = cls.id;
                option.textContent = cls.name;
                classSelect.appendChild(option);
            });
        }
    } catch (err) {
        console.error('Failed to load classes:', err);
    }
}

async function loadClassesForAttendance() {
    const deptId = document.getElementById('attDeptSelect').value;
    const classSelect = document.getElementById('attClassSelect');
    
    if (!deptId) {
        classSelect.innerHTML = '<option value="">Select Class</option>';
        return;
    }
    
    try {
        const res = await fetch(`${API_URL}/classes?departmentId=${deptId}`);
        const data = await res.json();
        
        classSelect.innerHTML = '<option value="">Select Class</option>';
        if (data.classes) {
            data.classes.forEach(cls => {
                const option = document.createElement('option');
                option.value = cls.id;
                option.textContent = cls.name;
                classSelect.appendChild(option);
            });
        }
    } catch (err) {
        console.error('Failed to load classes:', err);
    }
}

async function loadStudentsForAttendance() {
    // This is called when class is selected, but we load attendance data instead
    // So this function can be empty or trigger loadTodayAttendance
}

// ==================== STUDENT FUNCTIONS ====================

async function createStudent() {
    const deptId = document.getElementById('studentDeptSelect').value;
    const classId = document.getElementById('studentClassSelect').value;
    const name = document.getElementById('studentName').value.trim();
    const roll = document.getElementById('studentRoll').value.trim();
    const btn = event.target;
    
    if (!deptId || !classId || !name || !roll) {
        showStatus('Fill all fields', 'error');
        return;
    }
    
    btn.disabled = true;
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i data-lucide="loader-2"></i> Adding...';
    lucide.createIcons();
    
    try {
        const res = await fetch(`${API_URL}/students`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ departmentId: deptId, classId, name, rollNumber: roll })
        });
        const data = await res.json();
        if (res.ok) {
            showStatus('Student added successfully!', 'success');
            document.getElementById('studentName').value = '';
            document.getElementById('studentRoll').value = '';
            loadStudents();
        } else {
            showStatus(data.error, 'error');
        }
    } catch (err) {
        showStatus('Failed to add student', 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = originalHTML;
        lucide.createIcons();
    }
}

async function loadStudents() {
    showLoading('studentsList');
    try {
        const res = await fetch(`${API_URL}/students`);
        const data = await res.json();
        const container = document.getElementById('studentsList');
        if (data.students?.length > 0) {
            container.innerHTML = '';
            data.students.forEach(student => container.appendChild(createStudentCard(student)));
        } else {
            showEmpty('studentsList', 'No students found');
        }
    } catch (err) {
        showEmpty('studentsList');
        showStatus('Failed to load students', 'error');
    }
}

function createStudentCard(student) {
    const div = document.createElement('div');
    div.className = 'data-card';
    div.innerHTML = `
        <h4><i data-lucide="user"></i> ${student.name}</h4>
        <p><strong>Roll:</strong> <code>${student.rollNumber}</code></p>
        <p><strong>ID:</strong> <code>${student.id}</code></p>
        <p><strong>Class:</strong> ${student.className}</p>
        <p><strong>Department:</strong> ${student.departmentName}</p>
        <p><strong>Blockchain:</strong> ${student.chainLength} blocks</p>
        <div class="actions">
            <button onclick="viewStudentDetails('${student.departmentId}', '${student.classId}', '${student.id}')" class="btn-outline">
                <i data-lucide="eye"></i> View
            </button>
            <button onclick="updateStudentPrompt('${student.departmentId}', '${student.classId}', '${student.id}', '${student.name}', '${student.rollNumber}')" class="btn-warning">
                <i data-lucide="edit-3"></i> Update
            </button>
            <button onclick="deleteStudent('${student.departmentId}', '${student.classId}', '${student.id}')" class="btn-danger">
                <i data-lucide="trash-2"></i> Delete
            </button>
        </div>
    `;
    lucide.createIcons();
    return div;
}

async function searchStudents() {
    const query = document.getElementById('studentSearch').value.trim();
    if (!query) {
        showStatus('Enter search term', 'error');
        return;
    }
    
    showLoading('studentsList');
    try {
        const res = await fetch(`${API_URL}/students/search?query=${encodeURIComponent(query)}`);
        const data = await res.json();
        const container = document.getElementById('studentsList');
        if (data.results?.length > 0) {
            container.innerHTML = '';
            data.results.forEach(student => container.appendChild(createStudentCard(student)));
        } else {
            showEmpty('studentsList', 'No students match your search');
        }
    } catch (err) {
        showEmpty('studentsList');
        showStatus('Search failed', 'error');
    }
}

async function viewStudentDetails(deptId, classId, studentId) {
    showLoading('modalBody');
    const modal = document.getElementById('detailModal');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10);
    
    try {
        const res = await fetch(`${API_URL}/students/${deptId}/${classId}/${studentId}`);
        const data = await res.json();
        
        let html = `
            <h2><i data-lucide="user"></i> ${data.name}</h2>
            <p><strong>Roll Number:</strong> <code>${data.rollNumber}</code></p>
            <p><strong>ID:</strong> <code>${data.id}</code></p>
            <p><strong>Class:</strong> ${data.className}</p>
            <p><strong>Department:</strong> ${data.departmentName}</p>
            <h3><i data-lucide="link"></i> Attendance Blockchain</h3>
        `;
        
        data.blockchain.forEach(block => html += createBlockchainHTML(block));
        
        document.getElementById('modalBody').innerHTML = html;
        lucide.createIcons();
    } catch (err) {
        document.getElementById('modalBody').innerHTML = `<p style="color: var(--danger);">Error loading details</p>`;
    }
}

function updateStudentPrompt(deptId, classId, studentId, currentName, currentRoll) {
    const newName = prompt('Update student name:', currentName);
    const newRoll = prompt('Update roll number:', currentRoll);
    if ((newName && newName !== currentName) || (newRoll && newRoll !== currentRoll)) {
        updateStudent(deptId, classId, studentId, newName || currentName, newRoll || currentRoll);
    }
}

async function updateStudent(deptId, classId, studentId, name, rollNumber) {
    try {
        const res = await fetch(`${API_URL}/students/${deptId}/${classId}/${studentId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, rollNumber })
        });
        const data = await res.json();
        res.ok ? showStatus('Updated!', 'success') : showStatus(data.error, 'error');
        loadStudents();
    } catch (err) {
        showStatus('Update failed', 'error');
    }
}

async function deleteStudent(deptId, classId, studentId) {
    if (!confirm('Delete this student? This adds a deletion block.')) return;
    try {
        const res = await fetch(`${API_URL}/students/${deptId}/${classId}/${studentId}`, { method: 'DELETE' });
        const data = await res.json();
        res.ok ? showStatus('Deleted!', 'success') : showStatus(data.error, 'error');
        loadStudents();
    } catch (err) {
        showStatus('Delete failed', 'error');
    }
}

// ==================== ATTENDANCE FUNCTIONS ====================

async function loadTodayAttendance() {
    const deptId = document.getElementById('attDeptSelect').value;
    const classId = document.getElementById('attClassSelect').value;
    
    if (!deptId || !classId) {
        showStatus('Select department and class', 'error');
        return;
    }
    
    showLoading('attendanceList');
    try {
        const res = await fetch(`${API_URL}/attendance/class/${deptId}/${classId}/today`);
        const data = await res.json();
        
        const container = document.getElementById('attendanceList');
        container.innerHTML = `
            <div class="attendance-summary">
                <h3><i data-lucide="calendar-check"></i> ${data.className} - ${data.date}</h3>
                <div class="stats-row">
                    <div class="stat-item"><strong>Present:</strong> ${data.present}</div>
                    <div class="stat-item"><strong>Absent:</strong> ${data.absent}</div>
                    <div class="stat-item"><strong>Leave:</strong> ${data.leave}</div>
                    <div class="stat-item"><strong>Not Marked:</strong> ${data.notMarked}</div>
                </div>
            </div>
            <div class="attendance-grid" id="attendanceGrid"></div>
        `;
        
        const grid = document.getElementById('attendanceGrid');
        data.attendance.forEach(att => {
            const card = document.createElement('div');
            card.className = 'attendance-card';
            card.innerHTML = `
                <h5>${att.studentName}</h5>
                <p>Roll: ${att.rollNumber}</p>
                <p>Status: <span class="status-badge status-${att.status.toLowerCase().replace(' ', '-')}">${att.status}</span></p>
                <div class="status-buttons">
                    <button class="btn-success" onclick="markAttendance('${deptId}', '${classId}', '${att.studentId}', 'Present')">
                        <i data-lucide="check"></i> Present
                    </button>
                    <button class="btn-danger" onclick="markAttendance('${deptId}', '${classId}', '${att.studentId}', 'Absent')">
                        <i data-lucide="x"></i> Absent
                    </button>
                    <button class="btn-warning" onclick="markAttendance('${deptId}', '${classId}', '${att.studentId}', 'Leave')">
                        <i data-lucide="clock"></i> Leave
                    </button>
                </div>
            `;
            grid.appendChild(card);
        });
        lucide.createIcons();
    } catch (err) {
        showEmpty('attendanceList', 'Failed to load attendance');
        showStatus('Error loading attendance', 'error');
    }
}

async function markAttendance(deptId, classId, studentId, status) {
    const btn = event.target;
    const originalHTML = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i data-lucide="loader-2"></i>';
    lucide.createIcons();
    
    try {
        const res = await fetch(`${API_URL}/attendance/${deptId}/${classId}/${studentId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status, markedBy: 'Admin' })
        });
        const data = await res.json();
        if (res.ok) {
            showStatus(`Marked as ${status}!`, 'success');
            loadTodayAttendance();
        } else {
            showStatus(data.error, 'error');
        }
    } catch (err) {
        showStatus('Failed to mark attendance', 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = originalHTML;
        lucide.createIcons();
    }
}

async function viewAttendanceHistory() {
    const deptId = document.getElementById('historyDeptId').value.trim();
    const classId = document.getElementById('historyClassId').value.trim();
    const studentId = document.getElementById('historyStudentId').value.trim();
    
    if (!deptId || !classId || !studentId) {
        showStatus('Fill all fields', 'error');
        return;
    }
    
    showLoading('attendanceHistory');
    try {
        const res = await fetch(`${API_URL}/attendance/student/${deptId}/${classId}/${studentId}/history`);
        const data = await res.json();
        
        const container = document.getElementById('attendanceHistory');
        if (data.history?.length > 0) {
            container.innerHTML = `<h3 style="margin-bottom: 1rem; color: var(--text-primary);">Attendance History for ${data.studentName}</h3>`;
            data.history.forEach(record => {
                const card = document.createElement('div');
                card.className = 'data-card';
                card.innerHTML = `
                    <p><strong>Date:</strong> ${new Date(record.timestamp).toLocaleDateString()}</p>
                    <p><strong>Status:</strong> <span class="status-badge status-${record.status.toLowerCase()}">${record.status}</span></p>
                    <p><strong>Marked By:</strong> ${record.markedBy}</p>
                `;
                container.appendChild(card);
            });
        } else {
            showEmpty('attendanceHistory', 'No attendance records found');
        }
    } catch (err) {
        showEmpty('attendanceHistory');
        showStatus('Failed to load history', 'error');
    }
}

// ==================== VALIDATION FUNCTIONS ====================

async function validateSystem() {
    const btn = event.target;
    btn.disabled = true;
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i data-lucide="loader-2"></i> Validating...';
    lucide.createIcons();
    
    showStatus('Running full system validation...', 'info');
    showLoading('validationResults');
    
    try {
        const res = await fetch(`${API_URL}/attendance/validate/system`);
        const data = await res.json();
        const container = document.getElementById('validationResults');
        
        container.innerHTML = `
            <div class="data-card ${data.systemValid ? '' : 'invalid'}" style="border-left: 4px solid ${data.systemValid ? 'var(--success)' : 'var(--danger)'};">
                <h3><i data-lucide="${data.systemValid ? 'shield-check' : 'shield-alert'}"></i> 
                    System ${data.systemValid ? 'VALID' : 'INVALID'}
                </h3>
                <p><strong>Status:</strong> ${data.systemValid ? 'All chains intact' : 'Tampering detected'}</p>
            </div>
        `;
        
        ['departmentResults', 'classResults', 'studentResults'].forEach(type => {
            if (data.validation[type]?.length > 0) {
                const card = document.createElement('div');
                card.className = 'data-card';
                card.innerHTML = `<h3>${type.replace('Results', '')} Chains</h3>`;
                data.validation[type].forEach(r => {
                    card.innerHTML += `
                        <div class="validation-result ${r.valid ? '' : 'invalid'}">
                            <h5>${r.valid ? '✓' : '✗'} ${r[`${type.replace('Results', '')}Name`] || 'Unknown'}</h5>
                            <p>${r.message}</p>
                        </div>
                    `;
                });
                container.appendChild(card);
            }
        });
        
        lucide.createIcons();
        showStatus(data.systemValid ? 'System is secure!' : 'Tampering found!', data.systemValid ? 'success' : 'error');
    } catch (err) {
        showEmpty('validationResults', 'Validation failed');
        showStatus('Error during validation', 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = originalHTML;
        lucide.createIcons();
    }
}

async function viewStudentBlockchain() {
    const deptId = document.getElementById('blockchainDeptId').value.trim();
    const classId = document.getElementById('blockchainClassId').value.trim();
    const studentId = document.getElementById('blockchainStudentId').value.trim();
    
    if (!deptId || !classId || !studentId) {
        showStatus('Fill all fields', 'error');
        return;
    }
    
    showLoading('blockchainView');
    try {
        const res = await fetch(`${API_URL}/students/${deptId}/${classId}/${studentId}`);
        const data = await res.json();
        
        const container = document.getElementById('blockchainView');
        container.innerHTML = `<h3 style="margin-bottom: 1rem; color: var(--text-primary);">Blockchain for ${data.name}</h3>`;
        
        data.blockchain.forEach(block => {
            container.innerHTML += createBlockchainHTML(block);
        });
        
        lucide.createIcons();
    } catch (err) {
        showEmpty('blockchainView', 'Failed to load blockchain');
        showStatus('Error loading blockchain', 'error');
    }
}

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', () => {
    console.log('ChainGuard BAMS System Loaded');
    lucide.createIcons();
    
    // Setup navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const tab = item.getAttribute('data-tab');
            showTab(tab);
        });
    });
    
    // Initial load
    loadDepartments();
    loadDepartmentSelects();
    
    // Add spinning animation to loader icons
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        [data-lucide="loader-2"] {
            animation: spin 1s linear infinite;
        }
    `;
    document.head.appendChild(style);
});