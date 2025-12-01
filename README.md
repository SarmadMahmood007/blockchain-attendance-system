# 🔗 Blockchain-Based Attendance Management System (BAMS)

A **multi-layered hierarchical blockchain system** for managing attendance records with complete immutability, cryptographic security, and Proof of Work consensus.

---

## 🎯 **Project Overview**

This system implements a **3-layer blockchain architecture** where:
- **Layer 1:** Department Blockchain (independent)
- **Layer 2:** Class Blockchain (linked to department)
- **Layer 3:** Student Blockchain (linked to class, contains attendance)

Each layer's genesis block is cryptographically linked to its parent chain, ensuring any tampering at any level invalidates all dependent chains.

---

## ✨ **Features**

### 🔐 **Blockchain Core**
- ✅ Custom-built blockchain (no external libraries)
- ✅ SHA-256 cryptographic hashing
- ✅ Proof of Work (PoW) mining with difficulty adjustment
- ✅ Hierarchical chain linking (parent-child relationships)
- ✅ Multi-level validation system
- ✅ Immutable audit trail

### 📊 **Functional Features**
- ✅ **Department Management:** Create, view, update, delete (blockchain-safe)
- ✅ **Class Management:** Add classes under departments with chain linking
- ✅ **Student Management:** Register students with personal blockchains
- ✅ **Attendance Tracking:** Mark Present/Absent/Leave with blockchain records
- ✅ **Search & Filter:** Quick search across all entities
- ✅ **Validation:** Real-time blockchain integrity verification
- ✅ **History View:** Complete attendance history for students

### 🎨 **UI/UX**
- ✅ Modern glassmorphic design with dark theme
- ✅ Animated background effects
- ✅ Responsive layout (mobile-friendly)
- ✅ Real-time toast notifications
- ✅ Loading states and empty state handling
- ✅ Modal-based detailed views

---

## 🛠️ **Technology Stack**

### **Backend**
- **Runtime:** Node.js (v14+)
- **Framework:** Express.js
- **Hashing:** SHA-256 (crypto module)
- **Data Storage:** In-memory (upgradable to MongoDB/PostgreSQL)
- **API Style:** RESTful

### **Frontend**
- **HTML5** - Structure
- **CSS3** - Glassmorphic design with animations
- **Vanilla JavaScript** - No frameworks (pure JS)
- **Icons:** Lucide Icons
- **Fonts:** Google Fonts (Poppins, Fira Code)

---

## 📂 **Project Structure**
```
blockchain-assignment4/
│
├── backend/
│   ├── controllers/          # Business logic
│   │   ├── departmentController.js
│   │   ├── classController.js
│   │   ├── studentController.js
│   │   └── attendanceController.js
│   │
│   ├── models/              # Blockchain & data models
│   │   ├── Block.js
│   │   ├── Blockchain.js
│   │   └── Database.js
│   │
│   ├── routes/              # API endpoints
│   │   ├── departments.js
│   │   ├── classes.js
│   │   ├── students.js
│   │   └── attendance.js
│   │
│   ├── utils/               # Helpers
│   │   └── validation.js
│   │
│   ├── package.json
│   └── server.js            # Main entry point
│
├── frontend/
│   ├── index.html           # Main UI
│   ├── app.js              # Frontend logic
│   └── styles.css          # Glassmorphic design
│
├── .gitignore
└── README.md
```

---

## 🚀 **Installation & Setup**

### **Prerequisites**
- Node.js v14 or higher
- npm or yarn
- Modern web browser (Chrome, Firefox, Edge)

### **1. Clone the Repository**
```bash
git clone https://github.com/YOUR_USERNAME/blockchain-assignment4.git
cd blockchain-assignment4
```

### **2. Backend Setup**
```bash
cd backend
npm install
node server.js
```

Backend will start on: `http://localhost:3000`

### **3. Frontend Setup**

**Option A: Using http-server**
```bash
cd frontend
npx http-server -p 3001
```

**Option B: Using Python**
```bash
cd frontend
python -m http.server 3001
```

**Option C: VS Code Live Server**
- Install Live Server extension
- Right-click `index.html`
- Select "Open with Live Server"

Frontend will be available at: `http://localhost:3001`

---

## 📡 **API Endpoints**

### **Departments**
```http
POST   /api/departments              # Create department
GET    /api/departments              # Get all departments
GET    /api/departments/:id          # Get specific department
PUT    /api/departments/:id          # Update department
DELETE /api/departments/:id          # Delete department (adds block)
GET    /api/departments/search       # Search departments
```

### **Classes**
```http
POST   /api/classes                  # Create class
GET    /api/classes                  # Get all classes
GET    /api/classes/:deptId/:classId # Get specific class
PUT    /api/classes/:deptId/:classId # Update class
DELETE /api/classes/:deptId/:classId # Delete class
GET    /api/classes/search           # Search classes
```

### **Students**
```http
POST   /api/students                           # Add student
GET    /api/students                           # Get all students
GET    /api/students/:deptId/:classId/:id      # Get specific student
PUT    /api/students/:deptId/:classId/:id      # Update student
DELETE /api/students/:deptId/:classId/:id      # Delete student
GET    /api/students/search                    # Search students
```

### **Attendance**
```http
POST   /api/attendance/:deptId/:classId/:studentId  # Mark attendance
GET    /api/attendance/class/:deptId/:classId/today # Today's attendance
GET    /api/attendance/student/:deptId/:classId/:studentId/history # History
GET    /api/attendance/validate/system              # Validate entire system
```

---

## 🔗 **Blockchain Architecture**

### **Block Structure**
```javascript
{
  index: 0,                    // Block number
  timestamp: 1701234567890,    // Creation time (Unix)
  transactions: {},            // Data payload
  prevHash: "0000abc...",      // Previous block hash
  nonce: 12345,                // PoW solution
  hash: "0000def..."           // SHA-256 hash
}
```

### **Hierarchical Linking**
```
Department Chain (Layer 1)
    ↓ (genesis prevHash)
Class Chain (Layer 2)
    ↓ (genesis prevHash)
Student Chain (Layer 3)
    ↓ (attendance blocks)
Attendance Records
```

### **Proof of Work**
- **Difficulty:** Hash must start with `"0000"` (4 leading zeros)
- **Mining:** Increment nonce until valid hash found
- **Formula:** `SHA256(timestamp + transactions + prevHash + nonce)`

---

## 🔐 **Security Features**

### **Immutability**
- Once a block is mined, its hash is fixed
- Changing data invalidates the hash
- Chain validation detects tampering

### **Cryptographic Linking**
- Each block contains hash of previous block
- Tampering one block breaks entire chain
- Parent-child linking across layers

### **Validation System**
1. Recalculate hash of every block
2. Verify `prevHash` matches previous block
3. Check PoW validity (hash starts with "0000")
4. Validate cross-chain dependencies
5. Ensure genesis blocks link correctly

---

## 🎨 **UI Screenshots**

### Dashboard
![Dashboard](https://via.placeholder.com/800x400?text=Dashboard+Screenshot)

### Attendance Marking
![Attendance](https://via.placeholder.com/800x400?text=Attendance+Screenshot)

### Blockchain Validation
![Validation](https://via.placeholder.com/800x400?text=Validation+Screenshot)

---

## 🧪 **Testing**

### **Manual Testing Flow**
1. **Create Department** → Verify genesis block created
2. **Create Class** → Check class genesis links to department
3. **Add Student** → Verify student genesis links to class
4. **Mark Attendance** → Confirm attendance block added
5. **Run Validation** → Ensure all chains valid
6. **Attempt Tampering** → Modify data and validate (should fail)

### **API Testing (Postman/Thunder Client)**
```bash
# Health Check
GET http://localhost:3000/health

# Create Department
POST http://localhost:3000/api/departments
Content-Type: application/json
{
  "name": "Computer Science"
}
```

---

## 📈 **Future Enhancements**

- [ ] Persistent database (MongoDB/PostgreSQL)
- [ ] User authentication & authorization
- [ ] Role-based access control (Admin, Teacher, Student)
- [ ] QR code-based attendance
- [ ] Email/SMS notifications
- [ ] Analytics dashboard
- [ ] Export reports (PDF, Excel)
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Smart contract integration (Ethereum/Polygon)

---

## 🐛 **Known Issues**

- In-memory storage (data lost on server restart)
- No authentication system yet
- PoW mining can be slow for difficulty > 4
- Frontend requires manual refresh after some operations

---

## 🤝 **Contributing**

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📝 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 **Author**

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)

---

## 🙏 **Acknowledgments**

- Inspired by Bitcoin's blockchain architecture
- UI design inspired by glassmorphism trend
- Icons by [Lucide Icons](https://lucide.dev/)
- Fonts by [Google Fonts](https://fonts.google.com/)

---

## 📚 **Resources & References**

- [Bitcoin Whitepaper](https://bitcoin.org/bitcoin.pdf)
- [SHA-256 Specification](https://en.wikipedia.org/wiki/SHA-2)
- [Proof of Work Explained](https://en.bitcoin.it/wiki/Proof_of_work)
- [Blockchain Basics](https://www.blockchain.com/)

---


<div align="center">

**⭐ Star this repo if you found it helpful!**

Made using Node.js & Vanilla JavaScript

</div>
