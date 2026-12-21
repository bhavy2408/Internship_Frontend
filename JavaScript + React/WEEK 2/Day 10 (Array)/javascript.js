
// Task 1 – Student List Management
// Create an array of 5 student names.

// Requirements:
// 1. Display all student names.
// 2. Add a new student using push().
// 3. Remove the last student using pop().
// 4. Add a student at the beginning using unshift().
// 5. Remove the first student using shift().
// 6. Display all students using a for loop.
// 7. Display the total number of students using length.

{
let students = ["Bhavy", "Divyesh", "Parth", "Meet", "Dev"];

console.log("Initial Students:", students);

// Add student
students.push("Bhavesh");
console.log("After push:", students);

// Remove last student
students.pop();
console.log("After pop:", students);

// Add at beginning
students.unshift("Harsh");
console.log("After unshift:", students);

// Remove first student
students.shift();
console.log("After shift:", students);

// Display all students
for (let name of students) {
    console.log(name);
}

// Total students
console.log("Total Students:", students.length);
}

// Task 2 – Shopping Cart Management
// Create a shopping cart array.

// Initial products: Laptop, Mouse, Keyboard.

// Requirements:
// 1. Add Monitor using push().
// 2. Remove the last product using pop().
// 3. Add Mobile using unshift().
// 4. Check whether Laptop exists using includes().
// 5. Find the index of Keyboard using indexOf().
// 6. Display all products.
// 7. Display the total number of products.

{

    
let products = ["Laptop", "Mouse", "Keyboard"];

// Add Monitor
products.push("Monitor");

// Remove last product
products.pop();

// Add Mobile
products.unshift("Mobile");

// Search Laptop
console.log("Laptop Available:", products.includes("Laptop"));

// Find Keyboard index
console.log("Keyboard Index:", products.indexOf("Keyboard"));

// Display products
console.log("Shopping Cart:", products);

// Total products
console.log("Total Products:", products.length);

}   

// Task 3 – Number Array Operations
// Create this array:
// const numbers = [10, 20, 30, 40, 50, 60];


// Requirements:
// 1. Change 20 to 25.
// 2. Remove 30 using splice().
// 3. Add 35 at index 2 using splice().
// 4. Extract 40 and 50 using slice().
// 5. Check whether 60 exists using includes().
// 6. Find the index of 50 using indexOf().

{
    const Number = [10, 20, 30, 40, 50, 60];

    // 1. Change 20 to 25.
    console.log(Number.splice(1 , 1 , 25));
    console.log(Number);
    
    // 2. Remove 30 using splice().
    console.log(Number.splice(2,1));
    console.log(Number);

    // 3. Add 35 at index 2 using splice().
    console.log(Number.splice(2 , 0,  35));
    console.log(Number);
    

    // 4. Extract 40 and 50 using slice().
    let extract = Number.slice(3 , 5)
    console.log(extract);
    
    // 5. Check whether 60 exists using includes().
    let cheak = Number.includes(60)
    console.log(cheak);
    
    // 6. Find the index of 50 using indexOf().
    console.log("50 index Number is = ",Number.indexOf(50));
}

// Task 4 – Employee Management System
// Create an employee array with 5 employee names.

// Requirements:
// 1. Add a new employee.
// 2. Remove an employee.
// 3. Search for an employee using includes().
// 4. Find an employee's position using indexOf().
// 5. Display employees using for...of.
// 6. Display total employees using length.

{

let employees = ["Bhavy", "Dev", "Meet", "Shubham", "Ravi"];

// Add employee
employees.push("OM");

// Remove employee
employees.shift();

// Search employee
console.log("OM Available:", employees.includes("OM"));

// Find employee index
console.log("OM Index:", employees.indexOf("OM"));

// Display employees
for (let employee of employees) {
    console.log(employee);
}

// Total employees
console.log("Total Employees:", employees.length);

}
