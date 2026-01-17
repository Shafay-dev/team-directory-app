# Team Directory Application

A modern, full-stack employee directory application built with ColdFusion and React.

## 🚀 Features

- **Employee Directory** - View all team members with their details
- **Real-time Search** - Filter employees by name, role, or department
- **Department Filtering** - Quick filter by department chips
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Modern UI** - Clean, minimalist design with smooth animations
- **RESTful API** - JSON-based backend API

## 🛠️ Tech Stack

### Backend
- **ColdFusion (Lucee 5.4.8.2)** - Server-side logic
- **SQLite** - Lightweight database
- **CommandBox** - CF server management

### Frontend
- **React 18** - UI framework
- **Vite** - Fast build tool
- **Modern CSS** - Custom properties, gradients, animations

## 📁 Project Structure

```
team-directory-app/
├── backend/              # ColdFusion API
│   ├── api.cfm          # REST API endpoint
│   ├── EmployeeService.cfc  # Database service layer
│   ├── Application.cfc   # App configuration
│   └── lib/             # SQLite JDBC driver
├── database/            # SQLite database
│   ├── employee.db      # Employee data
│   └── schema.sql       # Database schema
└── frontend/            # React application
    ├── src/
    │   ├── App.jsx      # Main component
    │   └── main.jsx     # Entry point
    ├── package.json
    └── vite.config.js
```

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v18 or higher)
- CommandBox (ColdFusion)
- Git

### Backend Setup

1. **Install CommandBox:**
   - Download from: https://www.ortussolutions.com/products/commandbox
   - Extract to `C:\CommandBox\`

2. **Start ColdFusion Server:**
   ```bash
   cd backend
   box
   server start port=3000
   ```

3. **Verify API:**
   - Open: http://localhost:3000/api.cfm
   - Should return JSON with employee data

### Frontend Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open application:**
   - Navigate to: http://localhost:5173/

## 📊 Database Schema

**Table: Employee**

| Column | Type | Description |
|--------|------|-------------|
| ID | INTEGER | Primary key (auto-increment) |
| FirstName | VARCHAR(50) | Employee first name |
| LastName | VARCHAR(50) | Employee last name |
| Role | VARCHAR(100) | Job title |
| Email | VARCHAR(100) | Email address |
| Department | VARCHAR(50) | Department name |

## 🔌 API Endpoints

### GET `/api.cfm`
Get all employees

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "ID": 1,
      "FirstName": "John",
      "LastName": "Smith",
      "Role": "Senior Developer",
      "Email": "john.smith@company.com",
      "Department": "IT"
    }
  ]
}
```

### GET `/api.cfm?term=search`
Search employees

**Parameters:**
- `term` - Search string (searches FirstName and LastName)

**Response:** Same as above, filtered results

## 🎨 Features Showcase

- **Live Search** - Type to filter instantly
- **Department Chips** - Click to filter by department
- **Responsive Grid** - Auto-adjusts to screen size
- **Loading States** - Spinner while fetching data
- **Error Handling** - Graceful error messages with retry
- **Smooth Animations** - Card hover effects, fade-ins
- **Professional Design** - Modern gradient UI with clean typography

## 🧪 Testing

1. **Test Backend:**
   ```bash
   # Visit in browser
   http://localhost:3000/api.cfm
   http://localhost:3000/api.cfm?term=John
   ```

2. **Test Frontend:**
   - Open http://localhost:5173/
   - Try searching for employees
   - Click department filter chips
   - Verify all 5 employees display

## 📦 Building for Production

### Frontend Build:
```bash
cd frontend
npm run build
```

Creates optimized production build in `frontend/dist/`

## 👨‍💻 Developer

**Muhammad [Your Last Name]**
- Email: [your-email@example.com]
- GitHub: [your-github-username]

## 📄 License

This project was created as part of an internship application.

## 🙏 Acknowledgments

- Built with React + ColdFusion
- Design inspired by modern SaaS applications
- SQLite for lightweight database management

---

**Built with ❤️ for [Company Name] Internship Program**