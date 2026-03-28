// AI-Based Civic Issue Reporting System - MongoDB Setup

// Database: civic_issue_system

// USERS
db.users.insertMany([
{
  name: "Surya Patel",
  email: "surya@gmail.com",
  role: "citizen"
},
{
  name: "Admin User",
  email: "admin@city.gov",
  role: "admin"
}
]);

// DEPARTMENTS
db.departments.insertMany([
{
  name: "Road Maintenance"
},
{
  name: "Sanitation Department"
}
]);

// ISSUES
db.issues.insertMany([
{
  title: "Pothole on road",
  issueType: "pothole",
  severity: "high"
},
{
  title: "Garbage overflow",
  issueType: "garbage",
  severity: "medium"
}
]);

// ISSUE ASSIGNMENTS
db.issue_assignments.insertMany([
{
  assigned: true
},
{
  assigned: true
}
]);

// SAMPLE QUERY (Analytics)
db.issues.aggregate([
{
  $group: {
    _id: "$issueType",
    count: { $sum: 1 }
  }
}
]);