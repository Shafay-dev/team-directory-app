<!---
Simple REST API endpoint for employees
This returns employee data in JSON format
--->
<cfscript>
    // Set CORS headers for React frontend
    cfheader(name="Access-Control-Allow-Origin", value="*");
    cfheader(name="Access-Control-Allow-Methods", value="GET, POST, OPTIONS");
    cfheader(name="Access-Control-Allow-Headers", value="Content-Type");
    cfheader(name="Content-Type", value="application/json; charset=utf-8");
    
    // Handle OPTIONS preflight request
    if (cgi.request_method == "OPTIONS") {
        cfheader(statusCode="200");
        abort;
    }
    
    try {
        // Create employee service instance
        employeeService = new EmployeeService();
        
        // Check if search term provided
        searchTerm = url.term ?: "";
        
        if (len(searchTerm) > 0) {
            // Search employees
            employees = employeeService.searchEmployees(searchTerm);
        } else {
            // Get all employees
            employees = employeeService.getAllEmployees();
        }
        
        // Build response
        response = {
            "success": true,
            "count": employees.len(),
            "data": employees
        };
        
        if (len(searchTerm) > 0) {
            response["searchTerm"] = searchTerm;
        }
        
        // Return JSON
        writeOutput(serializeJSON(response));
        
    } catch (any e) {
        // Error response
        cfheader(statusCode="500");
        
        errorResponse = {
            "success": false,
            "error": e.message,
            "detail": e.detail
        };
        
        writeOutput(serializeJSON(errorResponse));
    }
</cfscript>
