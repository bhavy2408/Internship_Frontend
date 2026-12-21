// Task 1 – Student Result
// - Create a Promise.
// - Store student marks.
// - If marks are 35 or above, resolve.
// - Otherwise, reject.
// - Display the result using then() and catch().

// {
//   let studentMarks = 50;
//   let promise = new Promise((resolve, reject) => {
//     if (studentMarks <= 35) {
//       reject("failed!");
//     } else {
//       resolve("Passed");
//     }
//   });

//   promise.then((result) => {
//     console.log(result);
//   });

//   promise.catch((error) => {
//     console.log(error);
//   });
// }

// Task 2 – Bank Withdrawal
// - Create a Promise.
// - Balance = ₹5000.
// - Withdrawal = ₹3000.
// - Check sufficient balance.
// - Display remaining balance.

// {
//   let Balance = 5000;
//   let Withdrawal = 10000;

//   let promise = new Promise((resolve, reject) => {
//     if (Balance > Withdrawal) {
//       console.log(
//         `Withdraw :- ${Withdrawal} || Cureent Balance :- ${
//           Balance - Withdrawal
//         }`,
//       );
//       resolve("Withdraw Successfully!");
//     } else {
//       reject("Do not Withdraw , Because Balanace is Insufficient!");
//     }
//   });

//   promise.then((result) => {
//     console.log(result);
//   });
//   promise.catch((error) => {
//     console.log(error);
//   });
// }

// Task 3 – Login System
// - Create username and password.
// - Check login credentials.
// - Use resolve() for correct credentials.
// - Use reject() for incorrect credentials.
// - Use finally().

// {
//   function Login(Username, Password) {
//     return new Promise((resolve, reject) => {
//       let CorrectUSername = "Bhavy";
//       let CorrectPassword = "123456";

//       if (CorrectUSername == Username && CorrectPassword == Password) {
//         resolve("Login Successfully");
//       } else if (CorrectUSername == Username && CorrectPassword != Password) {
//         reject("Invalide Password!");
//       } else if (CorrectUSername != Username && CorrectPassword == Password) {
//         reject("Invalide USername!");
//       } else {
//         reject("Invalid USername And Password");
//       }
//     });
//   }

//   Login("Bhavy", "123456")
//     .then((result) => {
//       console.log(result);
//     })

//     .catch((error) => {
//       console.log(error);
//     })
//     .finally(() => {
//       console.log("login Process Completed");
//     });
// }

// Task 4 – Product Loading
// - Create a Promise.
// - Use setTimeout() for 3 seconds.
// - Resolve with product information.
// - Display the product using then().


// {
//     let loadproduct = () => {
//         return new Promise((resolve, reject) => {
//                 console.log("Product Loading ........");
                
//                 setTimeout(() => {
//                     let products = [
//                         {
//                             id : 1,
//                             name : "Laptop",
//                             price : 200000
//                         },
//                         {
//                             id : 2,
//                             name : "Mobile",
//                             price : 50000
//                         },
//                         {
//                             id : 3,
//                             name : "Keyboard",
//                             price : 3000
//                         }

//                     ]

//                     resolve(products)
//                 },5000);
//         })
//     }

//     loadproduct().then((products) => {
//         console.log("Product Loaded Successfully!");

//         products.forEach((product) => {
//             console.log(`
//                     ID : ${product.id} || Name : ${product.name} || Price : ${product.price}    
//                 `);
//         });
//     }).catch((error)=>{
//         console.log("Error",error);
//     }).finally(()=>{
//         console.log("Product Login Successfully");
//     })
// }


// Task 5 – Multiple API Requests
// - Create three Promises.
// - Student API.
// - Product API.
// - Employee API.
// - Use Promise.all().
// - Display all results.

{
    function getStudent() {
        return new Promise((resolve) => {
            setTimeout(() => {
                let students = [
                    { id: 1, name: "Bhavy", age: 19 },
                    { id: 2, name: "Meet", age: 20 },
                    { id: 3, name: "Harsh", age: 19 }
                ];
                resolve(students);
            }, 3000);
        });
    }

    function getProduct() {
        return new Promise((resolve) => {
            setTimeout(() => {
                let products = [
                    { id: 1, name: "Laptop", price: 50000 },
                    { id: 2, name: "Mobile", price: 20000 },
                    { id: 3, name: "Mouse", price: 800 }
                ];
                resolve(products);
            }, 1000);
        });
    }

    function getEmployee() {
        return new Promise((resolve) => {
            setTimeout(() => {
                let employees = [
                    { id: 1, name: "Rahul", role: "Developer" },
                    { id: 2, name: "Priya", role: "Designer" },
                    { id: 3, name: "Amit", role: "Manager" }
                ];
                resolve(employees);
            }, 4000);
        });
    }

    console.log("loading APi ......");
    
    Promise.all([
        getStudent(),
        getProduct(),
        getEmployee()
    ]).then((result) => {
        let [student , product , employee] =result;

        console.log("ALL API Data Loaded Successfully");
        console.log("Students :- ",student);
        console.log("Products :- ",product);
        console.log("Employees :- ",employee);
    }).catch((error)=>{
        console.log("API Error",error);
    }).finally(()=>{
        console.log("All API call Successfully");
    })


}