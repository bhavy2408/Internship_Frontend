// Task 1 – Student Information (Arrow Function)

// Requirements:
// 1. Create an arrow function displayStudent().
// 2. Accept student name and age.
// 3. Display student information.
// 4. Return the information.

{
  const studentinfo = (name, age) => {
    let info = `Student Name : ${name} || Age : ${age}`;
    console.log(info);
    return info;
  };

  const studentRecord = studentinfo("Bhavy", 20);
}

// Task 2 – Student Introduction (Template Literals)

// Requirements:
// 1. Create variables for name, age and city.
// 2. Display all information using template literals.
// 3. Calculate and display age after 5 years.

{
  const Name = "Bhavy";
  let Age = 19;
  let city = "Surat";

  let Introduction = `Hey , i am ${Name} , ${Age} year old , from ${city}. After 5 year, I will be ${5 + Age} year old`;
  console.log(Introduction);
}

// Task 3 – Employee Details (Destructuring)

// Requirements:
// 1. Create an employee object.
// 2. Properties: name, age, salary, department.
// 3. Extract all properties using object destructuring.
// 4. Display each property.

{
  let Employee = {
    Name: "Bhavy",
    Age: 19,
    Salary: 20000,
    Department: "Frontend",
  };

  const { name, Age, Salary, Department } = Employee;

  console.log("Name : ", name);
  console.log("Age : ", Age);
  console.log("Salary : ", Salary);
  console.log("Department : ", Department);
}

// Practice Level 2
// Task 4 – Shopping Cart (Spread Operator)

// Requirements:
// 1. Create an array of 5 product prices.
// 2. Create another array with 3 additional prices.
// 3. Merge both arrays using spread.
// 4. Display all prices.
// 5. Calculate the total price.

{
  let prices = [120.36, 450, 900.36, 4500, 70.36];
  let Additonal = [250.36, 96.36, 56];
  let Allprice = [...prices, ...Additonal];
  console.log(Allprice);

  let Total = Allprice.reduce((sum, prices) => {
    return sum + prices;
  }, 0);
  console.log("Total :- ", Total.toFixed(2));
}

// Task 5 – Calculate Marks (Rest Operator)

// Requirements:
// 1. Create a function calculateMarks().
// 2. Accept multiple subject marks using rest.
// 3. Calculate total marks using reduce().
// 4. Calculate average marks.
// 5. Display the result.

{
  let CalculateMArks = (...number) => {
    let total = number.reduce((sum, num) => sum + num, 0);
    let average = number.length > 0 ? total / number.length : 0;

    console.log("Total :- ", total);
    console.log("Average :- ", average);
  };

  CalculateMArks(99, 90, 80, 75, 65, 99, 96);
}

// Task 6 – Student Registration (let and const)

// Requirements:
// 1. Create a student name using const.
// 2. Create student age using let.
// 3. Update student age.
// 4. Create a block using {}.
// 5. Declare let and const inside the block.
// 6. Understand their scope.

{
  const registeredStudent = "Kavya";
  let registeredAge = 18;

  // Update student age
  registeredAge = 19;
  console.log(
    `Registered: ${registeredStudent}, Updated Age: ${registeredAge}`,
  );

  {
    let batchCode = "ES6-B1";
    const institute = "CodeAcademy";
    console.log(
      `Inside block -> Institute: ${institute}, Batch: ${batchCode}, Age: ${registeredAge}`,
    );
  }
}

// Challenge – Level 3
// Task 7 – Employee Management System

// Create an employee management system using ES6.

// Requirements:
// 1. Create an array of 5 employee objects.
// 2. Each employee should have:
//    - id
//    - name
//    - age
//    - salary
//    - department
// 3. Use forEach() to display employees.
// 4. Use destructuring to extract employee details.
// 5. Use arrow functions to calculate salary.
// 6. Use spread to add a new employee.
// 7. Use rest to calculate total salaries.
// 8. Use template literals to display employee information.

{
  let employees = [
    { id: 101, name: "Aarav", age: 25, salary: 45000, department: "Frontend" },
    { id: 102, name: "Neha", age: 29, salary: 60000, department: "Backend" },
    { id: 103, name: "Vikram", age: 32, salary: 75000, department: "DevOps" },
    { id: 104, name: "Pooja", age: 24, salary: 40000, department: "QA" },
    { id: 105, name: "Karan", age: 28, salary: 55000, department: "Design" },
  ];

  

  let EmployeeDisplay = (list) => {
    list.forEach(({id , name , age , salary , department})=>{
        console.log(`ID : ${id} || Name : ${name} || Age : ${age} || Salary : ${salary} || ${department}`);
    })
  }

  let NewEmployee  = {id : 106 , name : "Bhavy" , age : 20 , salary : 250000 , department : "Tester" }
  employees = [...employees , NewEmployee]

  console.log(EmployeeDisplay(employees));

  let MonthlySalary= (...monthlysalary) => monthlysalary.reduce((total , Currentsalary) => total + Currentsalary , 0)

  let grandtotal = MonthlySalary(...employees.map(({salary})=> salary));

  console.log("Grand Total :- ",grandtotal);
  
  
}

