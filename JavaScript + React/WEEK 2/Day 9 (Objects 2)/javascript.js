// Task 1 – Student Object

// Create a student object with:
// - Personal information
// - Address as a nested object
// - Education as a nested object
// - displayDetails() method
{
  const student = {
    Name: "Bhavy",
    Age: 19,
    RollNo: 8,
    Address: {
      city: "Surat",
      State: "Gujarat",
      Country: "India",
    },
    Education: {
      college: "Sutex",
      Course: "Full Stack Developer",
      Year: "2nd year",
    },

    display() {
      console.log(`
        Name : ${this.Name}
        Age :  ${this.Age}
        Roll No : ${this.RollNo}
        City : ${this.Address.city}
        State : ${this.Address.State}
        Country : ${this.Address.Country}
        College : ${this.Education.college}
        Course : ${this.Education.Course}
        Year : ${this.Education.Year}   
        `);
    },
  };

  student.display();
}

// Task 2 – Calculator Object
// Requirements:

// Create a calculator object with four methods:
// - add(a, b) – Addition
// - subtract(a, b) – Subtraction
// - multiply(a, b) – Multiplication
// - divide(a, b) – Division
// Also handle division by zero.

{
  let Methods = {
    add(a, b) {
      console.log("Addition");
      let sum = a + b;
      console.log("Addition :- ", sum);
    },
    sub(a, b) {
      console.log("Subtraction");
      let sum = a - b;
      console.log("Subtraction :- ", sum);
    },
    mul(a, b) {
      console.log("Multiplication");
      let sum = a * b;
      console.log("Multiplication :- ", sum);
    },
    Div(a, b) {
      console.log("Division");
      if (b == 0) {
        console.log("Zero is not divisible");
      } else {
        let sum = a / b;
        console.log("Division :- ", sum);
      }
    },
  };

  Methods.add(10, 20);
  Methods.sub(20, 10);
  Methods.mul(20, 30);
  Methods.Div(10, 5);
}

// Task 3 – Bank Account Management
// Requirements:

// Create a bankAccount object with:
// - Account holder
// - Account number
// - Balance
// - Nested account details (account type and branch)
// Create these methods:
// 1. deposit(amount)
// 2. withdraw(amount)
// 3. checkBalance()
// 4. displayDetails()
// Conditions:
// - Deposit amount must be greater than zero.
// - Withdrawal must not exceed the available balance.
// - Use this to access object properties.

{
  const BankAccout = {
    AccountHolder: "Bhavy",
    AccountNo: 125689,
    Balance: 300000,
    AccountDetail: {
      Type: "Saving Account",
      Branch: "Katargam",
    },

    Deposit(amount) {
      if (amount > 0) {
        this.Balance += amount;
        console.log(`${amount} Amount Deposited Successfully`);
      } else {
        console.log("Invalid Amount");
      }
    },

    Withdraw(amount) {
      if (this.Balance >= amount) {
        this.Balance -= amount;
        console.log(`${amount} Amount Withdraw Successfully`);
      } else {
        console.log("insufficient Amount");
      }
    },

    CheckBalance() {
      console.log("Your Balance :-", this.Balance);
    },

    display() {
      console.log(`
        Account Holder : ${this.AccountHolder}
        Account No : ${this.AccountNo}
        Balance : ${this.Balance}
        Account Type : ${this.AccountDetail.Type}
        Branch : ${this.AccountDetail.Branch}
        `);
    },
  };

  BankAccout.display();
  BankAccout.Deposit(5000);
  BankAccout.display();
  BankAccout.Withdraw(10000);
  BankAccout.display();
  BankAccout.CheckBalance();
  BankAccout.Withdraw(500000);
}

// Task 4 – Product Management
// Requirements:

// Create a product object with:
// - Product name
// - Price
// - Category
// - Nested seller details (seller name, city)
// Create these methods:
// 1. updatePrice(newPrice)
// 2. calculateDiscount(discountPercentage)
// 3. displayDetails()

{
  const products = {
    ProductName: "Iphone 14",
    Price: 100000,
    Category: "Mobile",
    SellerDetails: {
      SellerName: "Apple",
      City: "California",
    },

    updateProductPrice(newPrice) {
      this.Price = newPrice;
      console.log(`Price updated to ${this.Price}`);
    },

    calculateDiscount(discountPercentage) {
      const discountAmount = (this.Price * discountPercentage) / 100;
      return discountAmount;
      
    },

    displayProductDetails() {
      console.log(`Product Name: ${this.ProductName}`);
      console.log(`Price: ${this.Price}`);
      console.log(`Category: ${this.Category}`);
      console.log(`Seller Name: ${this.SellerDetails.SellerName}`);
      console.log(`City: ${this.SellerDetails.City}`);
    },
  };

  products.displayProductDetails();
  products.updateProductPrice(50000);
  products.displayProductDetails();
  const discount = products.calculateDiscount(10);
  console.log(`Discount Amount: ${discount}`);  
  console.log(`Price after Discount: ${products.Price - discount}`);
  
}
