// 1. Create an addition function.
// 2. Create a subtraction function.
// 3. Create a multiplication function.
// 4. Create a division function.
// 5. Apply parameter and return type annotations.
// 6. Display all results.

export {};

function add(a: number, b: number): number {
    return a + b;
}

function sub(a: number, b: number): number {
    return a - b;
}

function mul(a: number, b: number): number {
    return a * b;
}

function div(a: number, b: number): number {
    return a / b;
}

function display(): void {
    console.log("Addition:- ", add(10, 5));
    console.log("Subtraction:- ", sub(10, 5));
    console.log("Multiplication:- ", mul(10, 5));
    console.log("Division:- ", div(10, 5));
}

display();