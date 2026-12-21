function getStudent() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let students = [
        { id: 1, name: "Bhavy", age: 19 },
        { id: 2, name: "Meet", age: 20 },
        { id: 3, name: "Harsh", age: 19 },
        { id: 4, name: "Arjun", age: 21 },
        { id: 5, name: "Isha", age: 18 },
        { id: 6, name: "BHagwati", age: 22 },
      ];
      resolve(students);
    });
  }, 1000);
}

function getproducts() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let products = [
        { id: 1, name: "Laptop", price: 50000, stock: 5 },
        { id: 2, name: "Mobile", price: 20000, stock: 10 },
        { id: 3, name: "Mouse", price: 800, stock: 0 },
        { id: 4, name: "Keyboard", price: 1500, stock: 8 },
      ];

      resolve(products);
    }, 2000);
  });
}

function getEmployee() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let employees = [
        { id: 1, name: "Rahul", salary: 30000 },
        { id: 2, name: "Amit", salary: 40000 },
        { id: 3, name: "Jay", salary: 35000 },
      ];

      resolve(employees);
    }, 1500);
  });
}

function getOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let orders = [
        { id: 101, customer: "Bhavy", amount: 50000 },
        { id: 102, customer: "Meet", amount: 20000 },
        { id: 103, customer: "Harsh", amount: 1500 },
      ];

      resolve(orders);
    }, 2500);
  });
}

let loadbtn = document.getElementById("loadBtn")

loadbtn.addEventListener("click",()=>{
    loadbtn.disabled=true

    document.getElementById("message").innerText = "loading all Data........"

    Promise.all([
        getStudent(),
        getEmployee(),
        getproducts(),
        getOrder()
    ]).then((result)=>{
        let [Students , Employees , Products , Order] = result;

        console.log("All API data :- ",result);

        displayStudent(Students);
        displayEmployees(Employees);
        displayProducts(Products);
        displayOrder(Order);
        
        document.getElementById("message").innerText = "ALL Data Loaded Successfully ...."
    }).catch((Error) => {
        document.getElementById("message").innerText = "Error: "+ Error;
    }).finally(()=>{
        loadbtn.disabled = false;

        console.log("Loading Process Completed ");
        
    })
})

function displayStudent(students){
    document.getElementById("studentCount").innerText = students.length;

        document.getElementById("studentList").innerHTML=`
            <ul>
                ${students.map((student)=>`
                    <li>
                        ${student.name} - Age : ${student.age}
                    </li>
                `).join("")}
            </ul>
        `
}

function displayEmployees(Employees){
    document.getElementById("employeeCount").innerText = Employees.length;

    document.getElementById("employeeList").innerHTML = `
        <ul>
            ${Employees.map((employee)=>`
                <li>
                    ${employee.name} - Salary : ${employee.salary}
                </li>
            `)}
        </ul>
    `
}

function displayProducts(products){
    let availableproduct = products.filter((product)=>{
        return product.stock > 0;
    })

    document.getElementById("productCount").innerText = products.length

    document.getElementById("productList").innerHTML = 
    availableproduct.map((product) => {
        return `
            <div class="product">
                <h3>${product.name}</h3>
                <div>${product.price}</div>
                <div>${product.stock}</div>
            </div>
        `
    }).join("");

    let total = products.reduce((sum , products)=>{
        return sum + products.price;
    },0)

    document.getElementById("totalValue").innerText = 
        "Total Product Value :  ₹" + total;
}


function displayOrder(Orders) {
    document.getElementById("orderCount").innerText = Orders.length

    document.getElementById("orderCount").innerHTML = `
        <ul>
            ${Orders.map((order)=>`
                <li>
                    Order #${order.id}-
                    ${order.customer}-
                    ${order.amount}
                </li>
            `).join("")}
        </ul>
    `
}