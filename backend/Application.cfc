component {
    
    // Application name
    this.name = "TeamDirectoryApp";
    
    // Configure Java settings to load SQLite JDBC driver
    this.javaSettings = {
        loadPaths: [
            expandPath("./lib/"),
            expandPath("./lib/sqlite-jdbc-3.45.1.0/")
        ],
        loadColdFusionClassPath: true,
        reloadOnChange: false
    };
    
    // Enable robust error reporting
    this.enableRobustException = true;
    
    // Application timeout
    this.applicationTimeout = createTimeSpan(1, 0, 0, 0);
    this.sessionManagement = true;
    this.sessionTimeout = createTimeSpan(0, 0, 30, 0);
    
}
