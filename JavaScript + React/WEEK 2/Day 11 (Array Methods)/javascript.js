// Task 1 – Student Names (forEach)
// Create an array of 5 student names.

// Requirements:
// 1. Display all student names using forEach().
// 2. Display each student's name in uppercase.
// 3. Display the total number of students.

{
  let student = ["Bhavy", "Meet", "Harsh", "Shubham", "Om"];

  // 1. Display all student names using forEach().
  student.forEach(function (student) {
    console.log(student);
  });

  // 2. Display each student's name in uppercase.
  student.forEach(function (student) {
    console.log(student.toUpperCase());
  });

  // 3. Display the total number of students.
  student.forEach(function (student) {
    console.log(student.length);
  });

  console.log("Student Total Length :- ", student.length);
}

// Task 2 – Number Transformation (map)
// Requirements:
// 1. Create an array of 5 numbers.
// 2. Multiply every number by 2.
// 3. Add 10 to every number.
// 4. Create a new array containing the squares of all numbers.

{
  let Number = [1, 2, 3, 4, 5];

  // 2. Multiply every number by 2.
  let double = Number.map((num) => {
    return num * 2;
  });

  console.log(double);

  // 3. Add 10 to every number.
  let add10 = Number.map((num) => {
    return num + 10;
  });

  console.log(add10);

  // 4. Create a new array containing the squares of all numbers.
  let square = Number.map((num) => {
    return num ** 2;
  });

  console.log(square);
}

// Task 3 – Filter Students (filter)
// Requirements:
// 1. Create an array of students with names and marks.
// 2. Display students who passed (marks greater than or equal to 50).
// 3. Display students who scored more than 75.
// 4. Display students who failed.

{
  const students = [
    { name: "Bhavy", marks: 85 },
    { name: "Rahul", marks: 35 },
    { name: "Meet", marks: 75 },
    { name: "Parth", marks: 90 },
    { name: "Dev", marks: 40 },
  ];

  // 2. Display students who passed (marks greater than or equal to 50).
  let pass = students.filter((student) => {
    return student.marks >= 50;
  });

  console.log("pass Student = ", pass);

  // 3. Display students who scored more than 75.
  let more75 = students.filter((student) => {
    return student.marks >= 75;
  });

  console.log(more75);

  // 4. Display students who failed.

  let fail = students.filter((student) => {
    return student.marks <= 50;
  });

  console.log(fail);
}

// Task 4 – Find Student (find)
// Requirements:
// 1. Use the same student array.
// 2. Find the student named "Meet".
// 3. Find the first student who scored more than 80.
// 4. Find a student named "Amit" and check the result.

{
  const students = [
    { name: "Bhavy", marks: 85 },
    { name: "Rahul", marks: 35 },
    { name: "Meet", marks: 75 },
    { name: "Parth", marks: 90 },
    { name: "Dev", marks: 40 },
  ];

  // 2. Find the student named "Meet".
  let findmeet = students.find((students) => {
    return students.name == "Meet";
  });

  console.log(findmeet);

  // 3. Find the first student who scored more than 80.
  let score80 = students.find((student) => {
    return student.marks >= 80;
  });

  console.log(score80);

  // 4. Find a student named "Amit" and check the result.

  let result = students.find((student) => {
    return student.name == "Amit";
  });

  console.log(result);
}

// Task 5 – Shopping Cart Total (reduce)
// Requirements:
// 1. Create an array of 5 product prices.
// 2. Calculate the total price.
// 3. Calculate the total quantity of products.
// 4. Calculate the total cart value using product objects.

{
  const prices = [100, 200, 300, 400, 500];

  // 2. Calculate the total price.
  let totalprice = prices.reduce((sum, num) => {
    return sum + num;
  }, 0);

  console.log(totalprice);
  // 3. Calculate the total quantity of products.

  const cart = [
    { product: "Laptop", price: 50000, quantity: 1 },
    { product: "Mouse", price: 500, quantity: 2 },
    { product: "Keyboard", price: 1000, quantity: 1 },
  ];

  let quantity = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  console.log(quantity);
  // 4. Calculate the total cart value using product objects.

  let cartvalue = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
  console.log("Total Cart Value :- ", cartvalue);
}

// Task 6 – sort() (Sorting)
// Requirements:
// 1. Sort numbers in ascending order.
// 2. Sort numbers in descending order.
// 3. Sort student names alphabetically.
// 4. Sort products by price (low to high).
// 5. Sort students by marks (high to low).

{
  let number = [23, 56, 89, 75, 45];

  // 1. Sort numbers in ascending order.
  let ascendingorder = number.sort((a, b) => {
    return a - b;
  });

  console.log(ascendingorder);

  // 2. Sort numbers in descending order.
  let descendingorder = number.sort((a, b) => {
    return b - a;
  });
  console.log(descendingorder);

  // 3. Sort student names alphabetically.
  const student = ["Rahul", "Bhavy", "Meet", "Dev", "Parth"];
  student.sort();
  console.log(student);

  // 4. Sort products by price (low to high).
  const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1000 },
    { name: "Monitor", price: 12000 },
    { name: "Headphones", price: 2000 },
  ];

  let lowtohigh = products.sort((a, b) => {
    return a.price - b.price;
  });

  console.log(lowtohigh);

  // 5. Sort students by marks (high to low).

  const students = [
    { name: "Bhavy", marks: 85 },
    { name: "Rahul", marks: 45 },
    { name: "Meet", marks: 95 },
    { name: "Parth", marks: 75 },
    { name: "Dev", marks: 60 },
  ];

  let hightolow = students.sort((a, b) => {
    return b.marks - a.marks;
  });
  console.log(hightolow);
}
