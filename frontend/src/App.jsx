import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [employees, setEmployees] = useState([])
  const [filteredEmployees, setFilteredEmployees] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedDepartment, setSelectedDepartment] = useState('all')

  const API_URL = 'http://localhost:3000/api.cfm'

  useEffect(() => {
    fetchEmployees()
  }, [])

  const fetchEmployees = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch(API_URL)
      const data = await response.json()
      
      if (data.success) {
        setEmployees(data.data)
        setFilteredEmployees(data.data)
      } else {
        setError(data.error || 'Failed to fetch employees')
      }
    } catch (err) {
      setError('Failed to connect to the server. Make sure ColdFusion is running on port 3000.')
      console.error('Error fetching employees:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (term) => {
    setSearchTerm(term)
    filterEmployees(term, selectedDepartment)
  }

  const handleDepartmentFilter = (dept) => {
    setSelectedDepartment(dept)
    filterEmployees(searchTerm, dept)
  }

  const filterEmployees = (term, dept) => {
    let filtered = employees

    if (term.trim() !== '') {
      filtered = filtered.filter(emp =>
        emp.FirstName.toLowerCase().includes(term.toLowerCase()) ||
        emp.LastName.toLowerCase().includes(term.toLowerCase()) ||
        emp.Role.toLowerCase().includes(term.toLowerCase()) ||
        emp.Department.toLowerCase().includes(term.toLowerCase())
      )
    }

    if (dept !== 'all') {
      filtered = filtered.filter(emp => emp.Department === dept)
    }

    setFilteredEmployees(filtered)
  }

  const getDepartments = () => {
    const depts = [...new Set(employees.map(emp => emp.Department))]
    return depts.sort()
  }

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedDepartment('all')
    setFilteredEmployees(employees)
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="8" fill="url(#grad1)"/>
              <path d="M20 12C16.6863 12 14 14.6863 14 18C14 21.3137 16.6863 24 20 24C23.3137 24 26 21.3137 26 18C26 14.6863 23.3137 12 20 12Z" fill="white"/>
              <path d="M12 30C12 26.6863 14.6863 24 18 24H22C25.3137 24 28 26.6863 28 30V32H12V30Z" fill="white"/>
              <defs>
                <linearGradient id="grad1" x1="0" y1="0" x2="40" y2="40">
                  <stop offset="0%" stopColor="#6366f1"/>
                  <stop offset="100%" stopColor="#8b5cf6"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1>Team Directory</h1>
          <p>Discover and connect with your team members</p>
        </div>
      </header>

      <div className="container">
        {/* Search & Filters */}
        <div className="controls">
          <div className="search-box">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              type="text"
              placeholder="Search by name, role, or department..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="search-input"
            />
            {(searchTerm || selectedDepartment !== 'all') && (
              <button onClick={clearFilters} className="clear-btn" title="Clear filters">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            )}
          </div>

          {!loading && !error && (
            <div className="filter-chips">
              <button
                className={`chip ${selectedDepartment === 'all' ? 'active' : ''}`}
                onClick={() => handleDepartmentFilter('all')}
              >
                All Teams
              </button>
              {getDepartments().map(dept => (
                <button
                  key={dept}
                  className={`chip ${selectedDepartment === dept ? 'active' : ''}`}
                  onClick={() => handleDepartmentFilter(dept)}
                >
                  {dept}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Results Info */}
        {!loading && !error && (
          <div className="results-bar">
            <p className="results-text">
              <strong>{filteredEmployees.length}</strong> {filteredEmployees.length === 1 ? 'person' : 'people'} 
              {searchTerm && ` matching "${searchTerm}"`}
              {selectedDepartment !== 'all' && ` in ${selectedDepartment}`}
            </p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="state-container">
            <div className="spinner"></div>
            <p className="state-text">Loading team members...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="state-container error-state">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="22" stroke="#ef4444" strokeWidth="3"/>
              <path d="M24 14v14M24 32v2" stroke="#ef4444" strokeWidth="3" strokeLinecap="round"/>
            </svg>
            <p className="state-text error-text">{error}</p>
            <button onClick={fetchEmployees} className="retry-btn">Try Again</button>
          </div>
        )}

        {/* Employee Grid */}
        {!loading && !error && (
          <div className="employee-grid">
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((employee) => (
                <div key={employee.ID} className="employee-card">
                  <div className="card-header">
                    <div className="avatar">
                      {employee.FirstName[0]}{employee.LastName[0]}
                    </div>
                    <div className="status-indicator"></div>
                  </div>
                  <div className="card-body">
                    <h3 className="employee-name">{employee.FirstName} {employee.LastName}</h3>
                    <p className="role">{employee.Role}</p>
                    <div className="department-badge">{employee.Department}</div>
                  </div>
                  <div className="card-footer">
                    <a href={`mailto:${employee.Email}`} className="email-btn">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M2 4l6 4 6-4M2 4v8h12V4H2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Send Email
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="32" r="30" stroke="#e5e7eb" strokeWidth="3"/>
                  <path d="M32 20v16M32 44v2" stroke="#9ca3af" strokeWidth="3" strokeLinecap="round"/>
                </svg>
                <h3>No matches found</h3>
                <p>Try adjusting your search or filters</p>
                <button onClick={clearFilters} className="clear-filters-btn">Clear all filters</button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>Built with React & ColdFusion • {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default App
