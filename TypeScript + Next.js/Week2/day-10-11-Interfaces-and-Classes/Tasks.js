"use strict";
{
    let student1 = {
        name: "bhavy",
        age: 19,
        course: "fullstack"
    };
    let student2 = {
        name: "Hardik",
        age: 20,
        course: "fullstack"
    };
    console.log(student1);
    console.log(student2);
}
{
    let student1 = {
        name: "Bhavy",
        age: 19,
        course: "fullstack",
    };
    let student2 = {
        name: "Hardik",
        age: 20,
        course: "fullstack",
        phone: 121212121
    };
    console.log(student1);
    console.log(student2);
}
{
    let product1 = {
        ID: 101,
        Name: "BHavy"
    };
    product1.Name = "HArdik";
    // product1.ID = 103
    console.log(product1);
}
{
    let Employee1 = {
        name: "Bhavy",
        age: 19,
        ID: 102,
        salary: 20000
    };
    console.log(Employee1);
}
{
    const calcutate = {
        add(a, b) {
            return a + b;
        },
        sub(a, b) {
            return a - b;
        },
        mul(a, b) {
            return a * b;
        },
        div(a, b) {
            return a / b;
        }
    };
    console.log(calcutate.add(10, 5));
    console.log(calcutate.sub(10, 5));
    console.log(calcutate.mul(10, 5));
    console.log(calcutate.div(10, 5));
}
{
    class BankAccount {
        balance;
        name;
        constructor(name, balance) {
            this.balance = balance;
            this.name = name;
        }
        deposite(amount) {
            this.balance += amount;
            console.log("Deposited :- ", amount);
            console.log("Balance :- ", this.balance);
        }
        Withdraw(amount) {
            this.balance -= amount;
            console.log("Withdraw :- ", amount);
            console.log("Balance :- ", this.balance);
        }
        showBalance() {
            console.log("Name :- ", this.name);
            console.log("Balance :- ", this.balance);
        }
    }
    const Account = new BankAccount("Bhavy", 200000);
    Account.showBalance();
    Account.deposite(2000);
    Account.Withdraw(500000);
    Account.deposite(98000);
    Account.deposite(200000);
}
{
    class Animal {
        name;
        constructor(name) {
            this.name = name;
        }
        eat() {
            console.log(this.name, "is eating");
        }
    }
    class Dog extends Animal {
        bark() {
            console.log(this.name, "is Barking");
        }
    }
    let Dog1 = new Dog("tommy");
    Dog1.eat();
    Dog1.bark();
}
{
    class Car {
        brand;
        speed;
        constructor(brand, speed) {
            this.brand = brand;
            this.speed = speed;
        }
        start() {
            console.log(this.brand, "Car Started");
        }
    }
    let car1 = new Car("toyota", 250);
    car1.start();
    console.log("speed :- ", car1.speed);
}
