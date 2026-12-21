// 1. Create two numbers and perform addition.
{
    console.log("Task 1");
    let a = 70
    let b = 80
    
    console.log(a + b);
}

// 2. Perform subtraction, multiplication, and division.

{
    console.log("Task 2");
    
    let a = 10
    let b = 5

    console.log(a - b);
    console.log(a * b);
    console.log(a / b);
}

// 3. Find the remainder using the modulus (%) operator.

{
    console.log("Task 3");
    let a = 5
    let b = 10

    console.log(a % b);
}

// 4. Calculate the square of a number using **.
{
    console.log("Task 4");
    let a = 5
    let b =2
    console.log(a**b);
}

// 5. Use increment (++) and decrement (--) operators.

{
    console.log("Task 5");
    let a = 5
    console.log("a=",a);
    console.log(++a);
    console.log("a=",a);
    console.log(--a);
}

// 6. Practice assignment operators (+=, -=, *=, /=).

{
    console.log("Task 6");
    let a = 5
    let b = 10 
    console.log(a += b);
    console.log(a -= b);
    console.log(a *= b);
    console.log(a /= b);
}

// 7. Compare two numbers using >, <, and ===.

{
    console.log("Task 7");
    let a = 5
    let b = 10 
    console.log(a < b);
    console.log(a > b);
    console.log(a === b);
}

// 8	Check whether two values are equal using == and ===.

{
    console.log("Task 8");
        let a = 5
        let b = 10 
        console.log(a == b);
        console.log(a === b);
}

// 9	Check whether a person is eligible to vote (age >= 18).
{
    console.log("Task 9");
        let age = 20
        console.log("aligible",age >= 18);
        console.log("not aligible",age <= 18);
}

// 10	Use AND (&&) to check two conditions.
{
    console.log("Task 10");
        let marks = 90
        let age = 20
        console.log("aligible",age >= 18 && marks >= 80);
        console.log("not aligible",age <= 18 && marks <= 80) ;
}

// 11	Use OR (\|\|) to check multiple conditions.
{
    console.log("Task 11");
    let marks = 75;
    let age = 18;

    let result = marks >= 80 || age >= 18;

    console.log(result);
}

// 12	Use NOT (!) to reverse a Boolean value.

{
    console.log("Task 12");
    isstudent = true
    console.log(!isstudent);
    
}


// Day 4 Challenge

// Create a Student Result Checker.

// Requirements:
// 1. Store student name.
// 2. Store marks in 3 subjects.
// 3. Calculate total marks.
// 4. Calculate percentage.
// 5. Check whether the student passed (each subject must have at least 35 marks).
4

{
    let Name = prompt("Enter Student Name");
    let subject1 = parseInt(prompt("Enter marks for Subject 1:"));
    let subject2 = parseInt(prompt("Enter marks for Subject 2:"));
    let subject3 = parseInt(prompt("Enter marks for Subject 3:"));
    let total = subject1 + subject2 + subject3;
    let percentage = (total / 3 ) * 100
    let result = subject1 >= 35 && subject2 >= 35 && subject3 >=35 

    console.log("Subject 1 = ",subject1);
    console.log("Student Name = ", Name);
    console.log("Subject 2 = ",subject2);
    console.log("Subject 3 = ",subject3);
    console.log("Total Marks = ",total);
    console.log("Percentage = ",percentage);
    console.log("Result = ",result ? "Pass" : "Fail");    
}