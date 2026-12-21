// Level 1 – Advanced Object Manipulation
// Task 1. Dynamic Object Builder

// Create an empty object.

// Requirements:
// - Take 5 property names and values from the user.
// - Store them dynamically.
// - Display the complete object.
// - Print the total number of properties.

// {
//   let User = {};

//   for (let i = 1; i <= 5; i++) {
//     let key = prompt("Enter Key : ");
//     let value = prompt("Enter Value : ");

//     User[key] = value;
//   }

//   console.log(User);
//   console.log("Total Properties : ", Object.keys(User).length);
// }

// Task 2. Duplicate Property Counter

// Given:
// let data = {
//     name: "Bhavy",
//     age: 18,
//     city: "Surat",
//     course: "BSc IT",
//     skills: "JavaScript"
// };

// Requirements:
// - Count the total properties.
// - Check whether a particular key exists.
// - Display all keys and values.

{
  console.log("Task 2");

  let data = {
    name: "Bhavy",
    age: 18,
    city: "Surat",
    course: "BSc IT",
    skills: "JavaScript",
  };

  console.log("Total Properties : ", Object.keys(data).length);
  console.log("Email Exist : ", "email" in data);
  console.log("Name Exist : ", "name" in data);

  for (let key in data) {
    console.log(key, ":", data[key]);
  }
}

// Task 3. Object Property Analyzer

// Create an object containing at least 8 properties.

// Requirements:
// - Find the number of properties.
// - Find properties with numeric values.
// - Find properties with string values.
// - Display all property names in uppercase.

{
  console.log("Task 3");

  let data = {
    name: "Bhavy",
    age: 18,
    city: "Surat",
    course: "BSc IT",
    skills: "JavaScript",
    school: "V.T.Chockis",
    College: "R.v.Patel",
    phone: 8956237845,
  };

  console.log("Total Properties : ", Object.keys(data).length);

  for (let key in data) {
    if (typeof data[key] === "number") {
      console.log(key, ":", data[key]);
    }
  }

  for (let key in data) {
    if (typeof data[key] === "string") {
      console.log(key, ":", data[key]);
    }
  }

  for (let key in data) {
    console.log(key.toUpperCase());
  }
}

// Level 2 – Nested Objects & Logic
// Task 4. Student Management System
// let students = {
//     student1: {
//         name: "Bhavy",
//         marks: {
//             html: 85,
//             css: 90,
//             js: 95
//         }
//     },
//     student2: {
//         name: "Rahul",
//         marks: {
//             html: 75,
//             css: 80,
//             js: 70
//         }
//     }
// };

// Requirements:
// - Display both students' details.
// - Calculate each student's total and percentage.
// - Find the topper.
// - Display students who scored above 80%.

{
  console.log("Task 4");
  let students = {
    student1: {
      name: "Bhavy",
      marks: {
        html: 85,
        css: 90,
        js: 95,
      },
    },
    student2: {
      name: "Rahul",
      marks: {
        html: 75,
        css: 80,
        js: 70,
      },
    },
  };

  for (let key in students) {
    console.log(key, ":", students[key]);
  }

  for (let key in students) {
    let student = students[key];

    let total = student.marks.html + student.marks.css + student.marks.js;

    let percentage = total / 3;

    console.log("Name : ", student.name);

    console.log("Total : ", total);
    console.log("Percentage : ", percentage + "%");
  }

  let toppermarks = 0;
  let toppetname = "";

  for (let key in students) {
    let student = students[key];

    let total = student.marks.html + student.marks.css + student.marks.js;

    let percentage = total / 3;

    if (total > toppermarks) {
      toppermarks = total;
      toppetname = student.name;
    }
  }

  console.log("Topper Name :- ", toppetname);
  console.log("Total Mraks", toppermarks);
  console.log("percentage :- ", toppermarks / 3);

  let score = 0;
  let name = "";
  for (let key in students) {
    let student = students[key];

    let total = student.marks.html + student.marks.css + student.marks.js;

    if (total > score) {
      score = total;
      name = student.name;
    }
  }
  console.log("Name = ", name);
  console.log("HIgh score = ", score);
}

// Task 5. Shopping Cart System

// Create an object containing multiple products.

// Requirements:
// - Add products dynamically.
// - Update product quantities.
// - Calculate individual product totals.
// - Calculate the grand total.
// - Apply a 10% discount if the total is above ₹5,000.
// - Display the final bill.

{
  let products = {
    product1: {
      name: "Laptop",
      price: 50000,
      category: "Electronics",
      quantity: 5,
    },

    product2: {
      name: "Mobile",
      price: 20000,
      category: "Electronics",
      quantity: 10,
    },

    product3: {
      name: "Shoes",
      price: 2500,
      category: "Fashion",
      quantity: 8,
    },

    product4: {
      name: "Keyboard",
      price: 1500,
      category: "Electronics",
      quantity: 15,
    },
  };

  products["product5"] = {
    name: "Mouse",
    price: 4000,
    category: "Electronics",
    quantity: 25,
  };

  console.log(products);

  products.product1.quantity = 26;
  products.product2.quantity = 35;
  products.product3.quantity = 28;
  products.product4.quantity = 13;
  products.product5.quantity = 50;

  console.log(products);

  for (let key in products) {
    let product = products[key];

    let totalPrice = product.quantity * product.price;

    console.log(
      "Product name : ",
      product.name,
      "||",
      "Product Total price = ",
      totalPrice,
    );
  }

  let grandtotal = 0;
  for (let key in products) {
    let product = products[key];

    let totalPrice = product.quantity * product.price;

    grandtotal = grandtotal + totalPrice;
  }

  console.log("GrandTotal = ", grandtotal);

  let grandTotal = 0;

  for (let key in products) {
    let product = products[key];

    let total = product.price * product.quantity;

    grandTotal += total;
  }

  // Discount calculation
  let discount = 0;

  if (grandTotal > 300000) {
    discount = (grandTotal * 10) / 100;
  }

  let finalAmount = grandTotal - discount;

  console.log("Grand Total: ₹" + grandTotal);
  console.log("Discount: ₹" + discount);
  console.log("Final Amount: ₹" + finalAmount);
}

// Task 6. Employee Salary Management

// Create an employee object with nested salary details.

// Requirements:
// - Basic salary.
// - HRA = 20%.
// - DA = 10%.
// - Calculate gross salary.
// - Calculate annual salary.
// - Find the highest-paid employee from at least 3 employees.

{
  console.log("task 6");

  let employee = {
    id: 101,
    name: "Bhavy",
    age: 18,
    department: "IT",

    salary: {
      basicSalary: 30000,
      hra: 20,
      da: 10,
    },
  };

  let basic = employee.salary.basicSalary;

  let hra = (basic * employee.salary.hra) / 100;
  let da = (basic * employee.salary.da) / 100;
  let grosssalary = basic + hra + da;

  let AnnualSalary = grosssalary * 12;

  console.log("Emplyee name = ", employee.name);
  console.log("Emplyee ID = ", employee.id);
  console.log("Emplyee Age = ", employee.age);
  console.log("Emplyee Department = ", employee.department);
  console.log("Emplyee Basic Salary = ", basic);
  console.log("Emplyee HRA = ", hra);
  console.log("Emplyee DA = ", da);
  console.log("Emplyee Gross Salary = ", grosssalary);
  console.log("Emplyee Annual Salary = ", AnnualSalary);
}

// Level 4 – Real-World Challenges
// Task 7. Bank Account Management

// Create a bank account object.

// Requirements:
// - Account holder name.
// - Account number.
// - Balance.
// - Deposit method.
// - Withdraw method.
// - Check balance method.
// - Prevent withdrawal when balance is insufficient.

{
  console.log("Task 7");

  let BankAccount = {
    AccountHolder: "Bhavy",
    AccountNo: 234589,
    Balance: 500000,

    Deposite(Amount) {
      this.Balance += Amount;
      console.log(`₹${Amount} Deposited Successfully.`);
    },

    Withdraw(Amount) {
      if (Amount <= this.Balance) {
        this.Balance -= Amount;
        console.log(`₹${Amount} Withdraw Successfully.`);
      } else {
        console.log("Insufficient balance!");
      }
    },

    cheakBalance() {
      console.log(`Available Balance ₹${this.Balance}`);
    },
  };

  console.log("Account Holder :- ", BankAccount.AccountHolder);
  console.log("Account Number :- ", BankAccount.AccountNo);

  BankAccount.Deposite(30000);
  BankAccount.Withdraw(3200);
  BankAccount.cheakBalance();

  BankAccount.Withdraw(30000000);
}

// Task 8. Library Management System

// Create a library object with multiple books.

// Requirements:
// - Add a book.
// - Remove a book.
// - Search for a book.
// - Update book details.
// - Track available and borrowed books.
// - Display all books.

{
  console.log("Task 8");

  let Library = {
    Books: [
      {
        id: 1,
        title: "JavaScript Basics",
        author: "John",
        available: true,
      },
      {
        id: 2,
        title: "Learning React",
        author: "David",
        available: false,
      },
      {
        id: 3,
        title: "Python Programming",
        author: "Smith",
        available: true,
      },
    ],

    addBook(id, title, author) {
      this.Books.push({
        id: id,
        title: title,
        author: author,
        available: true,
      });
      console.log("Book Added Successfully!");
    },

    removeBook(id) {
      let index = this.Books.findIndex((book) => book.id == id);

      if (index !== -1) {
        this.Books.splice(index, 1);
        console.log("Book Removed Successfully!");
      } else {
        console.log("Book is not Found!");
      }
    },

    searchBook(title) {
      const book = this.Books.find(
        (book) => book.title.toLowerCase() === title.toLowerCase(),
      );

      if (book) {
        console.log("Book Found", book);
      } else {
        console.log("Not Found");
      }
    },

    updateBook(id, newtitle, newauthor) {
      let Book = this.Book.find((book) => book.id === id);

      if (Book) {
        this.title = newtitle;
        this.author = newauthor;
        console.log("Book is Updated");
      } else {
        console.log("Book is not Found");
      }
    },

    borrowedbook(id) {
      const book = this.Books.find((book) => book.id === id);

      if (book && book.available) {
        book.available == false;
        console.log("Borrowed Successfully");
      } else if (book) {
        console.log("Book is Already Borrowed");
      } else {
        console.log("Book is not found");
      }
    },

    returnBook(id) {
      let book = this.Books.find((book) => book.id === id);

      if (book && !book.available) {
        book.available == true;
        console.log("book Return Successfully");
      } else {
        console.log("book is not found OR already Available");
      }
    },

    display() {
      console.log("library Books");

      this.Books.forEach((book) => {
        console.log(`
          ID : ${book.id}
          Title : ${book.title}
          Author : ${book.author}
          Status : ${book.available ? "Aailable" : "Boorowed"}  
          `);
      });
    },
  };

  Library.display();
  Library.addBook(5, "Atomic Habbites", "jamis sons");
  Library.display();
  Library.removeBook(3);
  Library.display();
  Library.returnBook(2);
  Library.display();
  Library.searchBook("Atomic Habbites");
  Library.display();
  Library.borrowedbook(1);
  Library.display();
}


