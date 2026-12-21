// Project 2: Employee Salary Management System
export {};

// 1. Store employee ID, name, age and department.
// 2. Store employee basic salary.
let Employee : {
    ID : number,
    Name : string,
    Age : number ,
    Department : string,
    Basicsal:number
}={
    ID : 101,
    Name : "BHavy",
    Age : 19,
    Department : "Testor",
    Basicsal : 20000
}

// 3. Calculate HRA (20% of basic salary).

    function HRA(Basicsal : number):number{
        return (Basicsal * 20)/100
    }
// 4. Calculate DA (10% of basic salary).
    function DA(salary : number):number{
        return (salary * 10)/100
    }

// 5. Calculate bonus (5% of basic salary).
function calculateBonus(salary: number): number {
    return (salary * 5) / 100;
}

// 6. Calculate total salary.

function Total(Basicsal : number):number{
    return Basicsal + HRA(Basicsal) + DA(Basicsal) + calculateBonus(Basicsal)
}

// 7. Calculate annual salary.
    function AnnualSalary(salary: number):number{
        return salary * 12
    }

// 8. Calculate tax (5% of total salary).
    function calculateTax(salary: number): number {
        return salary * 0.05;
    }



// 9. Calculate final salary after tax.
     function Final(salary: number): number {
        return salary - calculateTax(salary);
    }   


// 10. Display a complete employee salary report.
function displayReport(): void {
    const basicSalary = Employee.Basicsal;

    const hra = HRA(basicSalary);
    const da = DA(basicSalary);
    const bonus = calculateBonus(basicSalary);

    const totalSalary = Total(basicSalary);
    const tax = calculateTax(totalSalary);
    const finalSalary = Final(totalSalary);
    const annualSalary = AnnualSalary(finalSalary);

    console.log("========== EMPLOYEE SALARY REPORT ==========");

    console.log("Employee ID:", Employee.ID);
    console.log("Employee Name:", Employee.Name);
    console.log("Age:", Employee.Age);
    console.log("Department:", Employee.Department);

    console.log("\n---------- SALARY DETAILS ----------");

    console.log("Basic Salary: ₹", basicSalary);
    console.log("HRA (20%): ₹", hra);
    console.log("DA (10%): ₹", da);
    console.log("Bonus (5%): ₹", bonus);

    console.log("\nTotal Salary: ₹", totalSalary);
    console.log("Tax (5%): ₹", tax);
    console.log("Final Monthly Salary: ₹", finalSalary);

    console.log("Annual Salary: ₹", annualSalary);

    console.log("============================================");
}

displayReport();


