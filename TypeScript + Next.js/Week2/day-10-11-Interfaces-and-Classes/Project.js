"use strict";
// 4. Practical Project – Employee Management System
// Let's combine interfaces and classes.
class EmployeeManagement {
    ID;
    name;
    age;
    salary;
    constructor(ID, name, age, salary) {
        this.ID = ID,
            this.name = name,
            this.age = age,
            this.salary = salary;
    }
    display() {
        console.log("\n=====Employee Details =====\n");
        console.log("\nName : ", this.name);
        console.log("\nID : ", this.ID);
        console.log("\nAge : ", this.age);
        console.log("\nSalary : ", this.salary);
    }
}
let employee1 = new EmployeeManagement(102, "Bhavy", 19, 20000);
employee1.display();
