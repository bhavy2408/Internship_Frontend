"use strict";
// Task 10 – Mini Project: Employee Management System
// Days 8–9 Final Project
//  Intermediate Level
let Employees = [
    {
        Name: "Bhavy",
        Age: 19,
        Phone: 9876543210,
        EmployeeId: "EMP001",
        Department: "IT",
        salary: 35000,
        Status: "Active"
    },
    {
        Name: "Rahul",
        Age: 25,
        Phone: 9876543211,
        EmployeeId: "EMP002",
        Department: "HR",
        salary: 30000,
        Status: "Active"
    },
    {
        Name: "Priya",
        Age: 28,
        Phone: 9876543212,
        EmployeeId: 1003,
        Department: "Finance",
        salary: 45000,
        Status: "Onleave"
    },
    {
        Name: "Amit",
        Age: 32,
        Phone: 9876543213,
        EmployeeId: "EMP004",
        Department: "Marketing",
        salary: 40000,
        Status: "InActive"
    },
    {
        Name: "Sneha",
        Age: 24,
        Phone: 9876543214,
        EmployeeId: 1005,
        Department: "Development",
        salary: 50000,
        Status: "Active"
    }
];
function Display() {
    console.log("\n----- ALL EMPLOYEES -----");
    Employees.forEach((employee) => {
        console.log("\nEmployee Name:", employee.Name);
        console.log("Employee ID:", employee.EmployeeId);
        console.log("Age:", employee.Age);
        console.log("Department:", employee.Department);
        console.log("Salary:", employee.salary);
        console.log("Status:", employee.Status);
    });
}
Display();
function searchEmployee(id) {
    let employee = Employees.find(emp => emp.EmployeeId === id);
    if (employee) {
        console.log("Employee Is Found");
        if (typeof employee.EmployeeId === "string") {
            console.log("String Id ", employee.EmployeeId.toLocaleLowerCase());
        }
        else {
            console.log("Number ID :- ", employee.EmployeeId.toFixed(0));
        }
        console.log("Name:", employee.Name);
        console.log("Department:", employee.Department);
        console.log("Salary:", employee.salary);
    }
    else {
        console.log("Employee is not Found");
    }
    function filter(status) {
        let FilterEmployee = Employees.filter(employee => employee.Status == status);
        console.log(`\n----- ${status.toUpperCase()} EMPLOYEES -----`);
        FilterEmployee.forEach((employee) => {
            console.log(employee.Name);
        });
    }
    function TotalSalary() {
        return Employees.reduce((total, employee) => total + employee.salary, 0);
    }
    function countemployee() {
        return Employees.length;
    }
    // 11. Execute Functions
    Display();
    searchEmployee(101);
    searchEmployee("EMP102");
    searchEmployee(999);
    filter("Active");
    filter("InActive");
    filter("Onleave");
    console.log("\n----- SUMMARY -----");
    console.log("Total Employees:", countemployee());
    console.log("Total Salary:", TotalSalary());
    console.log("\n====================================");
    console.log("          PROJECT COMPLETED");
    console.log("====================================");
}
