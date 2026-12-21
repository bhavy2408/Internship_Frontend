// Part 1: do...while Loop

// Beginner
// No.	Program	                Task
// 1	Number Printing	        Print numbers from 1 to 10 using do...while.
// 2	Reverse Numbers	        Print numbers from 10 to 1.
// 3	Sum Calculator	        Calculate the sum of numbers from 1 to 50.
// 4	Multiplication Table	Take a number and print its table from 1 to 10.

console.log("Part 1");

// {
//     console.log("Task 1");

//     let i=1
//     do{
//         console.log(i);
//         i++

//     }while(i <= 10)

// }

// {
//     console.log("Task 2");

//     let i=10
//     do{
//         console.log(i);
//         i--

//     }while(i >= 1)

// }

// {
//     console.log("Task 3");

//     let i = 0
//     let sum = 0

//     do{
//         sum = sum + i
//         i++
//     }while(i <= 50)

//     console.log(sum);

// }

// {
//     console.log("Task 4");

//     let num = Number(prompt("Enter Number:"))
//     let i=1
//     do{
//     console.log(`${num} X ${i} = ${num * i}`);
//     i++
//     }while(i <= 10)
// }

// Part 2: Practical Programs
// Intermediate
// No.	Program	            Task
// 5	Guessing Game	    Generate a random number and ask the user to guess it.
// 6	Password Checker	Allow the user 3 attempts to enter the correct password.
// 7	Star Pattern	    Print a triangle using nested loops.
// 8	Prime Number	    Check whether a number is prime or not.
// 9	Palindrome Number	Check whether a number is a palindrome.

console.log("Part 2");
// {
//     console.log("Task 5");

//     let Random =  Math.floor(Math.random() * 10) + 1
//     let gusse

//     do{

//         gusse = Number(prompt("Guessing Number 1 to 10 : "))
//         if(gusse > Random){
//             console.log("IS to high ");
//         }else if(gusse < Random){
//             console.log("Is to low");
//         }else{
//             console.log("Congratulation , Gusseing corretly");

//         }
//     }while(gusse != Random)
// }

// {
//     console.log("Task 6");

//     let correctpassword = "Bhavy"
//     let attemt = 0
//     let password
//     do{

//         password = prompt("Enter Your Password")
//         attemt++

//         if(password == correctpassword){
//             console.log("Login Successfully");
//             break;
//         }else{
//             console.log("Password is incorrect!");
//             console.log("Attempts left : ", 3 - attemt );
//         }
//     }while(attemt < 3)

//     if(password != correctpassword){
//         console.log("Your Account is locked , try again later");
//     }
// }

// {
//   console.log("Task 7");

//   for(let i = 1 ; i<=5 ; i++){
//     let pattern = ""

//     for(let  j=1 ; j<=i ; j++){
//         pattern += "*"
//     }
//     console.log(pattern);
//   }

// }

// {
//     console.log("Task 8");

//     let num = Number(prompt("Enter Number : "))
//     let isprime = true

//     if(num <= 1){
//         isprime = false
//     }else{
//         for(let i = 2 ; i < num ; i++){
//             if(num % 2 === 0){
//                 isprime = false
//                 break;
//             }
//         }
//     }

//     if(isprime){
//         console.log(`${num} is a Prime Number`);
//     }else{
//         console.log(`${num} is not a Prime Number`);
//     }
// }

// {
//     console.log("Task 9");

//     let num = Number(prompt("Enter Your Number : "))

//     let original = num
//     let reverse = 0;

//     while(num > 0){
//         let digit = num % 10;

//         reverse = reverse * 10 + digit

//         num = Math.floor(num /10)
//     }

//     if(original === reverse){
//         console.log("It is Palindrome");
//     }else{
//         console.log("It not is Palindrome");
//     }
// }

// Part 3: Final Challenge
// Advanced Challenge
// Program 10: Menu-Driven Calculator
// Create a calculator using switch and do...while.

// Requirements:
// 1. Display the following menu:
//    - 1. Addition
//    - 2. Subtraction
//    - 3. Multiplication
//    - 4. Division
//    - 5. Exit
// 2. Ask the user to enter their choice.
// 3. Take two numbers from the user.
// 4. Perform the selected operation using switch.
// 5. Use do...while to repeat the calculator until the user selects Exit.
// 6. Handle division by zero.

{
  console.log("Task 10");
  let choice;

  do {
    console.log("===== SIMPLE CALCULATOR =====");
    console.log("1. Addition");
    console.log("2. Subtraction");
    console.log("3. Multiplication");
    console.log("4. Division");
    console.log("5. Exit");

    choice = Number(prompt("Enter Your choice Given up(1-5): "));

    if (choice >= 1 && choice <= 4) {
      let num1 = Number(prompt("Enter First Number: "));
      let num2 = Number(prompt("Enter Second Number: "));
    switch (choice) {
      case 1:
        console.log("Addition = ", num1 + num2);
        break;

    case 2:
        console.log("Subtraction = ", num1 - num2);
        break;

    case 5:
        console.log("MultiPlication = ", num1 * num2);
        break;

    case 4:
        if(num2 == 0){
            console.log("Not divisible by Zero");
        }else{
            console.log("Division = ", num1 / num2);
        }
        break;

    default:
        console.log("InValid Choice!");
    }
      } else if (choice === 5) {
        console.log("Calculator Closed!");
    } else {
        console.log("Invalid Choice!");
    }
  } while (choice != 5);
}
