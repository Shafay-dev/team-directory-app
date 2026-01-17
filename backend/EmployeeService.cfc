component {
    
    function init() {
        variables.dbPath = expandPath("../database/employee.db");
        writeLog(file="employeeService", text="Initialized with DB path: " & variables.dbPath);
        return this;
    }
    
    public array function getAllEmployees() {
        try {
            writeLog(file="employeeService", text="Attempting to connect to database...");
            
            // Connect to database (driver is now in WEB-INF/lib, no manual loading needed)
            var conn = createObject("java", "java.sql.DriverManager")
                .getConnection("jdbc:sqlite:" & variables.dbPath);
            
            var stmt = conn.createStatement();
            var rs = stmt.executeQuery("SELECT ID, FirstName, LastName, Role, Email, Department FROM Employee ORDER BY ID");
            
            var employees = [];
            
            while (rs.next()) {
                arrayAppend(employees, {
                    "ID": rs.getInt("ID"),
                    "FirstName": rs.getString("FirstName"),
                    "LastName": rs.getString("LastName"),
                    "Role": rs.getString("Role"),
                    "Email": rs.getString("Email") ?: "",
                    "Department": rs.getString("Department") ?: ""
                });
            }
            
            rs.close();
            stmt.close();
            conn.close();
            
            return employees;
            
        } catch (any e) {
            // Log the actual error for debugging
            writeLog(file="employeeService", text="ERROR: " & e.message);
            writeLog(file="employeeService", text="DETAIL: " & e.detail);
            writeLog(file="employeeService", text="TYPE: " & e.type);
            
            // Also throw the error so we can see it in the browser
            throw(message="Database Error: " & e.message, detail=e.detail);
        }
    }
    
    /**
     * Search employees by first name or last name
     * @param searchTerm The search term to look for
     * @return Array of matching employees
     */
    public array function searchEmployees(required string searchTerm) {
        try {
            writeLog(file="employeeService", text="Searching for: " & arguments.searchTerm);
            
            // Connect to database
            var conn = createObject("java", "java.sql.DriverManager")
                .getConnection("jdbc:sqlite:" & variables.dbPath);
            
            // Prepare statement with LIKE clause for partial matching
            var sql = "SELECT ID, FirstName, LastName, Role, Email, Department FROM Employee WHERE FirstName LIKE ? OR LastName LIKE ? ORDER BY ID";
            var pstmt = conn.prepareStatement(sql);
            
            // Set parameters with wildcards for partial matching
            var searchPattern = "%" & arguments.searchTerm & "%";
            pstmt.setString(1, searchPattern);
            pstmt.setString(2, searchPattern);
            
            var rs = pstmt.executeQuery();
            
            var employees = [];
            
            while (rs.next()) {
                arrayAppend(employees, {
                    "ID": rs.getInt("ID"),
                    "FirstName": rs.getString("FirstName"),
                    "LastName": rs.getString("LastName"),
                    "Role": rs.getString("Role"),
                    "Email": rs.getString("Email") ?: "",
                    "Department": rs.getString("Department") ?: ""
                });
            }
            
            rs.close();
            pstmt.close();
            conn.close();
            
            writeLog(file="employeeService", text="Found " & employees.len() & " matching employees");
            
            return employees;
            
        } catch (any e) {
            writeLog(file="employeeService", text="SEARCH ERROR: " & e.message);
            throw(message="Search Error: " & e.message, detail=e.detail);
        }
    }
}
