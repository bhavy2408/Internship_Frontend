Day 8 Practice Tasks:
1. Create a student object with name, age, and city.
2. Create a product object with name, price, and category.
3. Access object properties using dot notation.
4. Access properties using bracket notation.
5. Add an email property to the student object.
6. Update the student's age.
7. Delete the city property.
8. Print all object properties using for...in.
9. Create a nested object for student address.
10. Create an employee object and display all its details.




Advance Level Task

Level 1 – Advanced Object Manipulation
Task 1. Dynamic Object Builder

Create an empty object.

Requirements:
- Take 5 property names and values from the user.
- Store them dynamically.
- Display the complete object.
- Print the total number of properties.



Task 2. Duplicate Property Counter

Given:
let data = {
    name: "Bhavy",
    age: 18,
    city: "Surat",
    course: "BSc IT",
    skills: "JavaScript"
};


Requirements:
- Count the total properties.
- Check whether a particular key exists.
- Display all keys and values.



Task 3. Object Property Analyzer

Create an object containing at least 8 properties.

Requirements:
- Find the number of properties.
- Find properties with numeric values.
- Find properties with string values.
- Display all property names in uppercase.
Level 2 – Nested Objects & Logic
Task 4. Student Management System
let students = {
    student1: {
        name: "Bhavy",
        marks: {
            html: 85,
            css: 90,
            js: 95
        }
    },
    student2: {
        name: "Rahul",
        marks: {
            html: 75,
            css: 80,
            js: 70
        }
    }
};


Requirements:
- Display both students' details.
- Calculate each student's total and percentage.
- Find the topper.
- Display students who scored above 80%.



Task 5. Shopping Cart System

Create an object containing multiple products.

Requirements:
- Add products dynamically.
- Update product quantities.
- Calculate individual product totals.
- Calculate the grand total.
- Apply a 10% discount if the total is above ₹5,000.
- Display the final bill.



Task 6. Employee Salary Management

Create an employee object with nested salary details.

Requirements:
- Basic salary.
- HRA = 20%.
- DA = 10%.
- Calculate gross salary.
- Calculate annual salary.
- Find the highest-paid employee from at least 3 employees.





Level 3 – Advanced Object Methods
Task 7. Object Transformation

Given:
let student = {
    name: "Bhavy",
    age: 18,
    course: "BSc IT"
};


Requirements:
- Convert object keys into an array.
- Convert object values into an array.
- Convert entries into an array.
- Create a new object using Object.fromEntries().




Task 8. Object Copying

Create an object with nested properties.

Requirements:
- Copy it using the spread operator.
- Change a property in the copied object.
- Check whether the original object changes.
- Understand shallow copying.
- Create a deep copy using structuredClone().


Task 9. Object Destructuring

Create a nested user object.

Requirements:
- Extract name, age, and email.
- Rename a destructured variable.
- Set default values.
- Extract nested city and state.





Level 4 – Real-World Challenges
Task 10. Bank Account Management

Create a bank account object.

Requirements:
- Account holder name.
- Account number.
- Balance.
- Deposit method.
- Withdraw method.
- Check balance method.
- Prevent withdrawal when balance is insufficient.




Task 11. Library Management System

Create a library object with multiple books.

Requirements:
- Add a book.
- Remove a book.
- Search for a book.
- Update book details.
- Track available and borrowed books.
- Display all books.





Task 12. Inventory Management System

Create an inventory object.

Requirements:
- Add products.
- Update stock.
- Delete products.
- Search by product name.
- Calculate total inventory value.
- Display low-stock products (quantity below 5).

Final Advanced Challenge
E-commerce Product Management

dribbble.com


Build an object-based product management system.

Required features:
1. Add, update, and delete products.
2. Search products by name.
3. Filter products by category.
4. Sort products by price.
5. Calculate total inventory value.
6. Apply product discounts.
7. Display out-of-stock products.
8. Generate a complete product report.
Example product structure:
let products = {
    p1: {
        name: "Laptop",
        price: 50000,
        category: "Electronics",
        stock: 10
    },
    p2: {
        name: "Mobile",
        price: 20000,
        category: "Electronics",
        stock: 5
    }
};