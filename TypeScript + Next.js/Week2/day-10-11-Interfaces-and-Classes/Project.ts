// 4. Practical Project – Employee Management System
// Let's combine interfaces and classes.

// Requirements:
// 1. Create an Employee interface.
// 2. Add name, age, employee ID and salary.
// 3. Create an EmployeeManagement class.
// 4. Implement the Employee interface.
// 5. Create a constructor.
// 6. Create a method to display employee details.
// 7. Create a method to calculate annual salary.

interface Employee {
    ID : number,
    name:string,
    age:number,
    salary : number

    display():void
}

class EmployeeManagement implements Employee{
    ID : number
    name : string
     age:number
    salary : number

    constructor(ID:number , name:string ,  age:number, salary : number){
        this.ID = ID,
        this.name = name,
        this.age = age,
        this.salary = salary
    }

    display():void{
        console.log("\n=====Employee Details =====\n");
        console.log("\nName : ",this.name);
        console.log("\nID : ",this.ID);
        console.log("\nAge : ",this.age);
        console.log("\nSalary : ",this.salary);
    }

}

let employee1 = new EmployeeManagement( 102, "Bhavy" , 19 , 20000)
employee1.display()