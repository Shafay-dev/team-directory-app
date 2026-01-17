BEGIN TRANSACTION;
CREATE TABLE IF NOT EXISTS "Employee" (
	"ID"	INTEGER NOT NULL,
	"FirstName"	VARCHAR(50) NOT NULL,
	"LastName"	VARCHAR(50) NOT NULL,
	"Role"	VARCHAR(100) NOT NULL,
	"Email"	VARCHAR(100),
	"Department"	VARCHAR(50),
	PRIMARY KEY("ID" AUTOINCREMENT)
);
INSERT INTO "Employee" VALUES (1,'John','Smith','Senior Developer','john.smith@company.com','IT');
INSERT INTO "Employee" VALUES (2,'Sarah','Johnson','Product Manager','sarah.johnson@company.com','Product');
INSERT INTO "Employee" VALUES (3,'Mike','Chen','UX Designer','mike.chen@company.com','Design');
INSERT INTO "Employee" VALUES (4,'Emily','David','Data Analyst','emily.davis@company.com','Analytics');
INSERT INTO "Employee" VALUES (5,'David','Wilson','Marketing Manager','david.wilson@company.com','Marketing');
COMMIT;
