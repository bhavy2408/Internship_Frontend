"use strict";
// Intersection
// [x] Task 1. Create two interfaces Person and Address. Combine them using &.
{
    let Person1 = {
        name: "Bhavy",
        Age: 19,
        city: "Surat",
        State: "Gujarat",
        Country: "India"
    };
    console.log(Person1);
}
// [x] Task 2. Create Product and Stock interfaces and combine them.
{
    let Product1 = {
        Name: "Laptop",
        Review: 5,
        Price: 2000,
        Quantity: 56
    };
    console.log(Product1);
}
// [x] Task 3. Create three interfaces User, Account and Permission. Combine all three using intersection types.
{
    let User1 = {
        UserName: "BHavy",
        age: 19,
        Email: "Bhavy@gmail.com",
        Password: 1234,
        role: "Testor",
        isAdmin: true
    };
    console.log(User1);
}
// union
//Task 1. Create a function that accepts string or boolean.
{
    function display(value) {
        console.log(value);
    }
    display("bhavy");
    display(true);
}
// [ ] Task 2. Create a function that accepts number or string and displays the value.
{
    function display(value) {
        console.log(value);
    }
    display("bhavy");
    display(89);
}
