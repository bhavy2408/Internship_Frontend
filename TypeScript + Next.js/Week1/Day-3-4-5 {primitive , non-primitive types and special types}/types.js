"use strict";
// 1. Create variables for your name, age, city and student status.
{
    let Name = "bhavy";
    let age = 19;
    let city = "surat";
    let isStudent = true;
    console.log("Variable 1");
    console.log(Name, age, city, isStudent);
}
// 2. Create a string array containing five subject names.
{
    let subjects = [
        "Maths",
        "Science",
        "English",
        "Gujarati",
        "Social Science"
    ];
    console.log(subjects);
}
// 3. Create a number array containing five marks.
{
    let marks = [12, 23, 25, 52, 70];
    console.log(marks);
}
// 4. Create a student object with name, age and course.
{
    let Student = {
        Name: "Bhavy",
        age: 19,
        Course: "full Stack"
    };
    console.log(Student);
}
// 5. Create a tuple containing name, age and isStudent.
{
    let student = [
        "Bhavy",
        19,
        true
    ];
    console.log(student);
}
// 6. Create an enum for five weekdays.
{
    let weekdays;
    (function (weekdays) {
        weekdays[weekdays["Monday"] = 0] = "Monday";
        weekdays[weekdays["Tuesday"] = 1] = "Tuesday";
        weekdays[weekdays["Wednesday"] = 2] = "Wednesday";
        weekdays[weekdays["Thursday"] = 3] = "Thursday";
        weekdays[weekdays["Friday"] = 4] = "Friday";
        weekdays[weekdays["Saturday"] = 5] = "Saturday";
        weekdays[weekdays["Sunday"] = 6] = "Sunday";
    })(weekdays || (weekdays = {}));
    console.log(weekdays.Monday);
    console.log(weekdays);
}
// 7. Create a function to calculate two numbers.
{
    function add(a, b) {
        return a + b;
    }
    console.log(add(10, 5));
}
// 8. Demonstrate any and unknown.
{
    let value1 = "Hello";
    value1 = 100;
    value1 = true;
    console.log(value1);
    let value2 = "Hello";
    if (value2 === "Hello") {
        console.log(value2.toUpperCase());
    }
}
// 9. Create a function with a void return type.
{
    function greet() {
        console.log("void ");
    }
    greet();
}
// 10. Create a function with a never return type.
{
    function throwError(message) {
        throw new Error(message);
    }
    ;
}
// 9. Mini Project – Student Marks Management
// Requirements:
// 1. Store student name, age and course.
// 2. Store marks for five subjects.
// 3. Calculate total marks.
// 4. Calculate average marks.
// 5. Find the highest and lowest marks.
// 6. Check pass or fail (35 marks minimum per subject).
// 7. Display a complete student report.
{
    let Student = {
        Name: "Bhavy",
        Age: 19,
        Course: "full Stack"
    };
    let Subject = [
        "Html",
        "Css",
        "JavaScript",
        "React.js",
        "Node.js"
    ];
    let Marks = [85, 33, 69, 79, 99];
    function Total(marks) {
        return marks.reduce((Total, mark) => Total + mark, 0);
    }
    function Averagemarks(marks) {
        return Total(marks) / marks.length;
    }
    function highest(marks) {
        return Math.max(...marks);
    }
    function Lowest(marks) {
        return Math.min(...Marks);
    }
    function Result(marks) {
        let ispassed = marks.every(mark => mark >= 35);
        return ispassed ? "Passed" : "Failed";
    }
    function display() {
        console.log("========== STUDENT REPORT ==========");
        console.log("Student Name:", Student.Name);
        console.log("Age:", Student.Age);
        console.log("Course:", Student.Course);
        console.log("\n---------- SUBJECT MARKS ----------");
        Subject.forEach((subject, index) => {
            console.log(`${subject} : ${Marks[index]}`);
        });
        console.log("\n---------- RESULT ----------");
        console.log("Total Marks:", Total(Marks));
        console.log("Average Marks:", Averagemarks(Marks));
        console.log("Highest Marks:", highest(Marks));
        console.log("Lowest Marks:", Lowest(Marks));
        console.log("Final Result:", Result(Marks));
        console.log("===================================");
    }
    display();
}
