"use strict";
console.log("================================");
console.log(" STUDENT MANAGEMENT SYSTEM");
console.log("================================");
// ===================================
// 1. PRIMITIVE DATA TYPES
// ===================================
let studentName = "Bhavy";
let studentAge = 19;
let isStudent = true;
let emptyValue = null;
let undefinedValue = undefined;
let uniqueId = Symbol("student");
let bigStudentId = 123456789n;
console.log("\n--- Primitive Types ---");
console.log("Name:", studentName);
console.log("Age:", studentAge);
console.log("Student:", isStudent);
console.log("Null:", emptyValue);
console.log("Undefined:", undefinedValue);
console.log("Symbol:", uniqueId.toString());
console.log("BigInt:", bigStudentId);
// ===================================
// 2. NON-PRIMITIVE DATA TYPES
// ===================================
// Array
let subjects = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "TypeScript"
];
let marks = [85, 90, 78, 88, 95];
// Tuple
let studentDetails = [
    "Bhavy",
    19,
    true
];
// Enum
var Course;
(function (Course) {
    Course["BSCIT"] = "BSc IT";
    Course["MSCIT"] = "MSc IT";
    Course["BCA"] = "BCA";
    Course["MCA"] = "MCA";
    Course["BTECH"] = "BTech";
})(Course || (Course = {}));
let studentCourse = Course.BSCIT;
// Object
let student = {
    id: 101,
    name: studentName,
    age: studentAge,
    course: studentCourse,
    city: "Surat"
};
console.log("\n--- Non-Primitive Types ---");
console.log("Subjects:", subjects);
console.log("Marks:", marks);
console.log("Tuple:", studentDetails);
console.log("Course:", studentCourse);
console.log("Student Object:", student);
// ===================================
// 3. SPECIAL DATA TYPES
// ===================================
// Any
let anyValue = "Hello";
anyValue = 100;
anyValue = true;
// Unknown
let unknownValue = "TypeScript";
if (typeof unknownValue === "string") {
    console.log("\nUnknown Value:", unknownValue.toUpperCase());
}
// Void
function welcome() {
    console.log("\nWelcome to Student Management System");
}
welcome();
// Never
function showError(message) {
    throw new Error(message);
}
// Function type
function calculateBonus() {
    return 100;
}
console.log("Bonus:", calculateBonus());
// ===================================
// 4. TYPE ANNOTATIONS
// ===================================
// Function parameters and return type
function addMarks(a, b) {
    return a + b;
}
function greetStudent(name) {
    return `Welcome ${name}`;
}
console.log("\n--- Type Annotations ---");
console.log("Addition:", addMarks(10, 20));
console.log(greetStudent(studentName));
// ===================================
// 5. TYPE INFERENCE
// ===================================
let collegeName = "Sutex";
let collegeAge = 50;
let activeStudent = true;
console.log("\n--- Type Inference ---");
console.log("College:", collegeName);
console.log("College Age:", collegeAge);
console.log("Active:", activeStudent);
// ===================================
// 6. RESULT CALCULATION
// ===================================
function calculateTotal(marks) {
    return marks.reduce((total, mark) => total + mark, 0);
}
function calculateAverage(total, count) {
    return total / count;
}
function findHighest(marks) {
    return Math.max(...marks);
}
function findLowest(marks) {
    return Math.min(...marks);
}
function checkResult(marks) {
    return marks.every(mark => mark >= 35)
        ? "PASS"
        : "FAIL";
}
// ===================================
// 7. STUDENT REPORT
// ===================================
let totalMarks = calculateTotal(marks);
let averageMarks = calculateAverage(totalMarks, marks.length);
let highestMarks = findHighest(marks);
let lowestMarks = findLowest(marks);
let result = checkResult(marks);
console.log("\n================================");
console.log("       STUDENT REPORT");
console.log("================================");
console.log("Student ID:", student.id);
console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Course:", student.course);
console.log("City:", student.city);
console.log("\n--- Subject Results ---");
subjects.forEach((subject, index) => {
    console.log(`${subject}: ${marks[index]}`);
});
console.log("\n--- Final Results ---");
console.log("Total Marks:", totalMarks);
console.log("Average Marks:", averageMarks);
console.log("Highest Marks:", highestMarks);
console.log("Lowest Marks:", lowestMarks);
console.log("Final Result:", result);
console.log("================================");
console.log("       PROJECT COMPLETED");
console.log("================================");
