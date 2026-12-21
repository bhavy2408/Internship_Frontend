// Task 1 – Student Information
// Requirements:
// - Create an async function getStudent().
// - Return student name, age, and course.
// - Use await to get the result.
// - Display student information.

// async function getStudent() {
//   return {
//     name: "Alex",
//     age: 20,
//     course: "JavaScript",
//   };
// }

// async function displayStudent() {
//   const student = await getStudent();

//   console.log("Name : ", student.name);
//   console.log("Age : ", student.age);
//   console.log("Course : ", student.course);
// }
// displayStudent();

// Task 2 – Product Loading
// Requirements:
// - Create a function loadProducts().
// - Return a Promise.
// - Use setTimeout() for 3 seconds.
// - Use Async/Await.
// - Handle errors using try/catch.

// {
//   function loadPRoduct() {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//         let success = true;

//         if (success) {
//           let products = [
//             { id: 1, name: "Laptop", price: 50000 },
//             { id: 2, name: "Mobile", price: 20000 },
//             { id: 3, name: "Keyboard", price: 1500 },
//             { id: 4, name: "Mouse", price: 500 },
//           ];
//           resolve(products);
//         }else{
//             reject("Product Loading Failed......")
//         }
//       }, 3000);
//     });
//   }
// }

// async function displayproducts() {
//         try{
//             console.log("Loading Products......");

//             let products = await loadPRoduct();

//             console.log("Products Loaded Successfully!");

//             products.forEach((product) => {
//                 console.log(
//                     product.id,
//                     product.name,
//                     product.price
//                 );
//             });
//         }catch(error){
//             console.log("Error",error);

//         }
// }
// displayproducts()

// Task 3 – Bank Account Withdrawal
// Requirements:
// - Initial balance ₹10,000.
// - Withdraw ₹4,000.
// - Check available balance.
// - If sufficient, complete transaction.
// - Otherwise, throw an error.

// - Display remaining balance.

async function BankBAlance(amount) {
  let balance = 10000;

  try {
    console.log("processing Transavction......");
    
    await new Promise((resolve, reject) => {
        setTimeout(resolve,5000)
    });

    if(amount <= 0){
        throw new Error("Enter A Valid Withdrawel Amount!...");
    }

    if(amount > balance){
        throw new Error("Insufficeient Balance")
    }
    balance = balance-amount

    console.log("Withdtraw Amount : ",amount);
    console.log("YOur Balance : ",balance);

  } catch (error){
    console.log("Transaction Failed :- ",error.message);
    
  }
}

BankBAlance(1000)

// Task 4 – Login System
// Requirements:
// - Create a login function.
// - Accept username and password.
// - Return a Promise.
// - Use Async/Await.
// - Handle incorrect credentials with try/catch

async function Loginsystem(username , passsword) {
        let correctUsername = "Bhavy"
        let correctPassword = "123456"

        try{
            await new Promise((resolve, reject) => {
                setTimeout(resolve,2000)
            })
            if(passsword != correctPassword && username != correctUsername ){
                throw new Error("Incorrect Username And Password")
            }
            if(username != correctUsername ){
                throw new Error("Incorrect Username Try Again")
            }

            if(passsword != correctPassword ){
                throw  new Error("Incorrect Password Try Again")
            }

            console.log("Login Successfully");
            
        }catch(error){
            console.log("Error : ",error.message);
            
        }
}

Loginsystem("Bhavy","12356")