// 1. (Age Checker) Check whether a person is eligible to vote.

{
    console.log("Task 1");
    
    let age = prompt("Enter Your Age = ")
    
    if (age <= 18)
        console.log("IS Not Eligible to Vote")
    else
        console.log("IS Eligible to vote");
        
}

// 2. (Even or Odd) Check whether a number is even or odd.
{
    console.log("Task 2");
    
    let num = prompt("Enter Your Number ")
    
    if (num % 2 == 0)
        console.log("Even Number")
    else
        console.log("Odd Number");
        
}

// 3. (Positive or Negative) Check positive, negative, or zero.

{
    console.log("Task 3");
    
    let num = prompt("Enter Your Number ")
    
    if (num < 0)
        console.log("Negative Number")
    else
        console.log("Positive Number");
        
}

// 4. (Largest Number) Find the largest among 3 numbers.

{
    console.log("Task 4");
    let a = prompt("Enter Your Number A ")
    let b = prompt("Enter Your Number B ")
    let c = prompt("Enter Your Number C ")

    if(a > b && a > b){
        console.log(a + " A IS Largest Number");
    } else if(b > a && b > c){
        console.log(b + " B IS Largest Number");
    }else{
        console.log(c + " C IS Largest Number");
    }
}

// 5. (Grade Calculator) Calculate grade based on marks.

{
    console.log("Task 5")
    let Marks = prompt("Enter your Marks")

    if(Marks >= 90 ){
        console.log("Grade A");
    }else if(Marks >= 80 ){
        console.log("Grade B");
    }else if(Marks >= 65 ){
        console.log("Grade C");
    }else if(Marks >= 50 ){
        console.log("Grade D");
    }else if(Marks >= 40 ){
        console.log("Grade E");
    }else{
        console.log("Fail");
    }
}

// 6. (Simple Calculator) Use switch for +, -, ×, ÷.

{
    console.log("Task 6")
    
    let num1 = Number(prompt("Enter Your 1st Number "))
    let num2 = Number(prompt("Enter Your 2nd Number "))

    let operator = prompt("Let choice Operator(+ , - , * , /) ")

    switch(operator){
        case "+":
            console.log("Addition :- ", num1 + num2);
            break;
        
        case "-":
            console.log("Substraction :- ", num1 - num2);
            break;

        case "*":
            console.log("Multiplication :- ", num1 * num2);
            break;

        case "/":
            if(num2 != 0){
                console.log("Division :- ",num1 / num2);
            }else{
                console.log("Cannot divisible By zero");
            }
            break;

        default:
            console.log("Invalid Operator");
    }

}

// 7. (Day Finder) Enter 1–7 and print the day name.

{
    console.log("Task 7")

    let Day = Number(prompt("Enter number of Day (1-7) "))
    
    switch(Day){
        case 1:
            console.log("Monday");
            break;
        
        case 2:
            console.log("Tuesday");
            break;

        case 3:
            console.log("Wednesday");
            break;


        case 4:
            console.log("Thrusday");
            break;
            
        case 5:
            console.log("Friday");
            break;
            
        case 6:
            console.log("Saturday");
            break;

        case 7:
            console.log("Sunday");
            break;

        default:
            console.log("Invalid Day number");
    }

}

// 8. (Electricity Bill) Calculate bill based on electricity units.

{
    console.log("Task 7")

    let unit =  Number(prompt("Enter Electricity Units: "))
    let bill = 0
    
    if(unit <= 100){
        bill = unit * 5
    }else if(unit <= 200){
        bill = (100 * 5 ) + (unit - 100) * 7
    }else{
        bill = (100 * 5)+ (100 * 7) + (unit - 200) * 10
    }
    
    console.log("Electricity units :- ",unit)
    console.log("Total bill :- ",bill);
}



// Day 5 Challenge: Student Result Checker

// Requirements:
// 1. Enter student name.
// 2. Enter marks of 3 subjects.
// 3. Calculate total and percentage.
// 4. Check Pass/Fail (minimum 35 in each subject).
// 5. Display grade.

{
    console.log("Day 5 Challenge: Student Result Checker.");

    let Name = String(prompt("Enter Your Name :"))
    let Subject1 = Number(prompt("Enter Your Subject1 Marks : "))
    let Subject2 = Number(prompt("Enter Your Subject2 Marks : "))
    let Subject3 = Number(prompt("Enter Your Subject3 Marks : "))
    let Total = Subject1 + Subject2 + Subject3
    let Percentage = (Total / 3) 

    console.log("Name : ",Name);
    console.log("Subject 1 Marks = ",Subject1);
    console.log("Subject 2 Marks = ",Subject2);
    console.log("Subject 3 Marks = ",Subject3);
    console.log("Total = ",Total);
    console.log("Percentage = ",Percentage.toFixed(2),"%");

    if(Subject1 <= 35 && Subject2 <= 35 && Subject3 <= 35){
        console.log("Fail");
    }else if(Percentage >= 90){
        console.log("Pass , Grade = A");    
    }else if(Percentage >= 80){
        console.log("Pass , Grade = B");    
    }else if(Percentage >= 65){
        console.log("Pass , Grade = c");    
    }else if(Percentage >= 50){
        console.log("Pass , Grade = D");    
    }else if(Percentage >= 33){
        console.log("Pass , Grade = E");    
    }else{
        console.log("Fail");    
    }   
}