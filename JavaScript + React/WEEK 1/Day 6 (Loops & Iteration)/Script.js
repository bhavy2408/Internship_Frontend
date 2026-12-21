// 1. (Number) Printing Print 1 to 100 using for loop.

{
    console.log("Task 1");
    
    for(let i=1 ; i <= 100 ; i++){
        console.log(i);       
    }
}

// 2. (Reverse Printing) Print 100 to 1.
{
    console.log("Task 2");

    for(let i=100 ; i >=1 ; i--){
        console.log(i);   
    }
}

// 3. (Even Numbers)Print even numbers from 1 to 50.

{
    console.log("Task 3");

    for(let i=1 ; i <=50 ; i++){
        if(i % 2 == 0){
            console.log(i);            
        }
    }
}

// 4. (Odd Numbers) Print odd numbers from 1 to 50.
{
    console.log("Task 4");

    for(let i=1 ; i <=50 ; i++){
        if(i % 2 == 0){
            continue
        }
        console.log(i);
        
    }
}

// 5. (Multiplication Table)Print the table of any number.

{
    console.log("Task 5");

    let number = Number(prompt("Enter Number = "))
    for(let i=1 ; i <=10 ; i++){
        console.log(`${number} X ${i} = ${number * i}`);
    }
}

// 6. (Sum of Numbers)Calculate sum from 1 to 100.

{
    console.log("Task 6");
    let sum = 0
    for(let i=1 ; i<=100 ; i++){
        sum = sum + i
    }
    console.log(sum);
}

// 7. (Factorial)Calculate factorial of a number.

{
    console.log("Task 7");
    let n = Number(prompt("Enter Number = "))
    let fact = 1;

    for(let i = 1 ; i<=n ; i++ ){
        fact =fact * i
    }
    console.log(fact);    
}

// 8. (While Loop)print 1 to 20 using while.

{   
    console.log("Task 8");
    
    let i=1
    while(i<=20){
        console.log(i);
        i++
        
    }
}

// 9. (brek) Stop the loop when number reaches 10.
{   
    console.log("Task 9");
    
    for(let i=0 ; i<=50 ; i++){
        if(i==10){
            break;
        }
        console.log(i);
        
    }
}

// 10. (continue)Skip number 5 while printing 1 to 10.
{   
    console.log("Task 9");
    
    for(let i=0 ; i<=10 ; i++){
        if(i==5){
            continue;
        }
        console.log(i);

    }
}

// Day 6 Challenge: Multiplication Table Generator

// Requirements:
// 1. Take a number from the user.
// 2. Print its multiplication table from 1 to 10.
// 3. Use a for loop.
// 4. Display the result properly.

{
    let num = Number(prompt("Enter a number:"));
    
    console.log("Multiplication Table of " + num);
    console.log("--------------------------");
    
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }
}
