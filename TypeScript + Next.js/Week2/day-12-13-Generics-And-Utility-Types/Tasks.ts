// 1. Generic Functions
// Concept: Create reusable functions that work with different data types.
// Task	Practice
// 1	Create a generic function that accepts a number and returns it.
{
  function number<T>(value: T): T {
    return value;
  }

  console.log(number(23));
}

// 2	Create a generic function that accepts a string or number and displays it.
{
  function numberstring<T>(value: T): T {
    return value;
  }

  console.log(numberstring(26));
  console.log(numberstring("BHavy"));
}
// 3	Create a generic function that accepts an array and returns the first element.
{
  function Array<T>(value: T[]): T {
    return value[3];
  }

  let number = Array([23, 25, 56, 89]);
  console.log(number);
}

// 4	Create a generic function that accepts two values of the same type and returns them in an array.
{
  function getArray<T>(value1: T, value2: T): T[] {
    return [value1, value2];
  }

  console.log(getArray<number>(23, 56));
  console.log(getArray<string>("Bhavy", "Meet"));
}

// 5	Create a generic function to swap two values.
{
  console.log("A : 10 ||  B = 20");

  function swap<T>(value1: T, value2: T): T[] {
    return [value2, value1];
  }

  console.log(swap(10, 20));
}

// 6	Create a generic function that accepts an array of students and returns the total number of students.
{
  interface student {
    name: string;
  }

  function studentcount<T>(studentname: T[]): number {
    return studentname.length;
  }

  const students: student[] = [
    { name: "Bhavy" },
    { name: "Meet" },
    { name: "shubham" },
  ];

  console.log(students);
  console.log(studentcount(students));
}

// 2. Generic Interfaces
// Concept: Use generics inside interfaces to create reusable object structures.
// Task	Practice
// 7	Create a generic interface Box<T> with a value property.

{
  interface Box<T> {
    status: number;
    Message: string;
    data: T;
  }

  interface user {
    name: string;
    id: number;
  }

  let Student1: Box<user> = {
    status: 200,
    Message: "Success",
    data: {
      name: "bhavy",
      id: 12,
    },
  };
  console.log(Student1.data);
}

// 8	Create a generic interface Student<T> with name and data properties.
{
  interface Student<T> {
    name: string;
    data: T;
  }

  let student1: Student<number> = {
    name: "bhavy",
    data: 19,
  };

  let student2: Student<string> = {
    name: "bhavy",
    data: "B.sc.it",
  };

  let student3: Student<boolean> = {
    name: "bhavy",
    data: false,
  };

  console.log(student1);
  console.log(student2);
  console.log(student3);
}

// 9	Create a generic interface Response<T> with status, message and data.
{
  interface Response<T> {
    Status: number;
    message: string;
    data: T;
  }

  let Response1: Response<number[]> = {
    Status: 200,
    message: "Success",
    data: [23, 25, 56],
  };

  let Response2: Response<{}> = {
    Status: 400,
    message: "Failed",
    data: {
      name: "Bhavy",
      Age: 19,
    },
  };

  console.log(Response1);
  console.log(Response2);
}
// 10	Create a generic interface Product<T> with id, name and details.
{
  interface Product<T> {
    ID: number;
    name: string;
    details: T;
  }

  let Product1: Product<number> = {
    ID: 102,
    name: "Bhavy",
    details: 2000,
  };
  console.log(Product1);
}

// 11	Create a generic interface ApiResponse<T> that stores an array of data.
{
  interface ApiResponce<T> {
    data: T;
  }

  let pricedata: ApiResponce<number[]> = {
    data: [2300, 6000, 9000, 8900],
  };

  console.log(pricedata);
}
// 12	Create a generic interface Result<T, E> that stores either success data or an error.
{
  interface Result<T, E> {
    success: boolean;
    data: T | null;
    Error: E | null;
  }

  const Result1: Result<string, string> = {
    success: true,
    data: "Login Successfull",
    Error: null,
  };

  const result2: Result<string, string> = {
    success: false,
    data: null,
    Error: "Invalid Password",
  };

  console.log(Result1);
  console.log(result2);
}

// 3. Generic Classes
// Concept: Use generics in classes to store and manage different types of data.
// Task	Practice
// 13	Create a generic class Storage<T> that stores one value.
{
  class Storage<T> {
    private store: T;

    constructor(value: T) {
      this.store = value;
    }

    getdata(): T {
      return this.store;
    }
  }

  let number = new Storage(23);
  console.log(number.getdata());

  let String = new Storage("Bhavy");
  console.log(String.getdata());
}

// 14	Create a generic class Calculator<T> for storing values.
{
  class Calculator<T extends number> {
    num1: T;
    num2: T;

    constructor(a: T, b: T) {
      this.num1 = a;
      this.num2 = b;
    }

    addition(): number {
      return this.num1 + this.num2;
    }

    Subtraction(): number {
      return this.num1 - this.num2;
    }

    Division(): number {
      return this.num1 / this.num2;
    }

    Multiplication(): number {
      return this.num1 * this.num2;
    }
  }

  let cal = new Calculator(20, 10);

  console.log("Addition:", cal.addition());
  console.log("Subtraction:", cal.Subtraction());
  console.log("Multiplication:", cal.Multiplication());
  console.log("Division:", cal.Division());
}

// 15	Create a generic class Queue<T> with add and remove methods.

{
  class Queue<T> {
    item: T[] = [];

    add(value: T): void {
      this.item.push(value);
    }

    remove(): T | undefined {
      return this.item.shift();
    }

    display(): void {
      console.log(this.item);
    }
  }

  let q1 = new Queue<number>()
  q1.add(25)
  q1.add(28)
  q1.add(29)

  q1.display()

  q1.remove()

  q1.display()

}

// 16	Create a generic class Stack<T> with push, pop and display methods.

{
  class Stack<T> {
    items: T[] = [];

    push(value: T): void {
      this.items.push(value);
    }

    pop(): T | undefined {
      return this.items.pop();
    }

    display(): void {
      console.log(this.items);
    }
  }

  const s1 = new Stack<string>();

  s1.push("HTML");
  s1.push("CSS");
  s1.push("JavaScript");

  s1.display();

  console.log("Removed:", s1.pop());

  s1.display();
}
// 17	Create a generic class DataManager<T> with add, delete and get methods.

{
  class DataManager<T> {
    data: T[] = [];

    add(value: T): void {
      this.data.push(value);
    }

    delete(index: number): void {
      this.data.splice(index, 1);
    }

    get(): T[] {
      return this.data;
    }
  }

  const manager = new DataManager<string>();

  manager.add("HTML");
  manager.add("CSS");
  manager.add("React");

  console.log("All Data:", manager.get());

  manager.delete(1);

  console.log("After Delete:", manager.get());
}
// 18	Create a generic class Library<T> to manage books or student records.
{
  interface Book {
    id: number;
    name: string;
    author: string;
  }

  class Library<T> {
    items: T[] = [];

    add(value: T): void {
      this.items.push(value);
    }

    getAll(): T[] {
      return this.items;
    }

    display(): void {
      console.log(this.items);
    }
  }

  const library = new Library<Book>();

  library.add({
    id: 1,
    name: "JavaScript",
    author: "John",
  });

  library.add({
    id: 2,
    name: "TypeScript",
    author: "David",
  });

  library.display();
}

// 4. Generic Extends
// Concept: Use extends to restrict generic types and ensure that they follow specific rules.
// Task	Practice
// 19	Create a generic function that accepts only objects with a name: string property.

{
  function displayName<T extends { name: string }>(value: T): void {
    console.log(value.name);
  }


  displayName({
    name: "Bhavy",
    age: 19

  })
}
// 20	Create a generic function that accepts only objects with name and age properties.
{
  function object<T extends { name: string, Age: number }>(value: T): void {
    console.log(value.name, value.Age);
  }


  object({
    name: "Bhavy",
    Age: 19
  })
}

// 21	Create a generic function that accepts only numeric values using T extends number.
{
  function number<T extends number>(a: T, b: T): number {
    return a + b
  }

  console.log(number(10, 20));
}

// 22	Create a generic function using K extends keyof T to access object properties.
{
  function getvalue<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key]
  }

  let student = {
    name: "Bhavy",
    Age: 19
  }

  console.log(getvalue(student, "name"));
  console.log(getvalue(student, "Age"));

}

// 23	Create a generic class that accepts only objects having an id property.

{
  class DataManager<T extends { id: number }> {
    data: T[] = [];

    add(value: T): void {
      this.data.push(value);
    }

    display(): void {
      console.log(this.data);
    }
  }

  let students = new DataManager<{
    id: number;
    name: string;
  }>();

  students.add({ id: 1, name: "Bhavy" });
  students.add({ id: 2, name: "Rishabh" });

  students.display();

}
// 24	Create a generic interface that extends another generic interface.
{

  interface Person<T> {
    id: number;
    data: T;
  }

  interface Student<T> extends Person<T> {
    name: string;
    course: T;
  }

  let student: Student<string> = {
    id: 1,
    data: "Student Data",
    name: "Bhavy",
    course: "BSc IT"
  };

  console.log(student);

}


// Utitlies 
// 1.partial Utitlies 

// [ ] Task 1: Create Partial Student

// Create a Student interface with id, name, age and course. Create a Partial type and provide only name and age.

{
  interface Student {
    id: number,
    Name: string,
    Age: number,
    Course: string
  }

  type update = Partial<Student>

  let student1: update = {
    Name: "Bhavy",
    Age: 19
  }

  console.log(student1);
}




// [ ] Task 2: Update Employee

// Create an Employee interface with id, name, department and salary. Write a function to update employee details using Partial.

{
  interface Employee {
    id: number,
    Name: string,
    Dept: string,
    Salary: number
  }

  type update = Partial<Employee>

  let Employee1: update = {
    Name: "Bhavy",
    Dept: 'It'
  }

  console.log(Employee1);
}



// [ ] Task 3: Product Update

// Create a Product interface with id, name, price and stock. Update only price and stock.

{
  interface Product {
    id: number,
    name: string,
    price: number,
    stock: number
  }

  function Update(product: Product, update: Partial<Product>) {
    return {
      ...product,
      ...update
    }
  }

  const product1: Product = {
    id: 101,
    name: "Laptop",
    price: 50000,
    stock: 20
  };

  const updateproduct1 = Update(product1, {
    price: 45000,
    stock: 23
  })


  console.log(updateproduct1);

}


// [ ] Task 4: User Profile

// Create a User interface with username, email, phone and address. Create an update function using Partial.

interface Username {
  username: string,
  email: string,
  phone: number,
  address: string
}

function Updateuser(username: Username, update: Partial<Username>) {
  return {
    ...username,
    ...update
  }

}
let useraname1: Username = {
  username: "Bhavy",
  email: "bhavy@gmail.com",
  phone: 7889788978,
  address: "surat"
}


let updateusername = Updateuser(useraname1, {
  address: "Pune",
  username: "Meet"
})

console.log(updateusername);



// [ ] Task 5: Student Management

// Create an array of students and a function that updates a student by ID using Partial<Student>.

{
  interface Student {
    id: number,
    Name: string,
    Age: number,
    Course: string
  }

  const students: Student[] = [
    {
      id: 1,
      Name: "Bhavy",
      Age: 19,
      Course: "BSc IT"
    },
    {
      id: 2,
      Name: "Rishabh",
      Age: 20,
      Course: "BSc CS"
    },
    {
      id: 3,
      Name: "Sneha",
      Age: 18,
      Course: "BSc Math"
    }
  ]


  function UpdateStudent(id: number, update: Partial<Student>): void {
    const student = students.find(s => s.id == id)

    if (student) {
      Object.assign(student, update)
      console.log("Student is Updated");
    } else {
      console.log("Student not Found");
    }
  }


  UpdateStudent(1, {
    Name: "Meet",
    Age: 20
  })

  console.log(students);
  console.log(UpdateStudent);
  console.log(students);
}

// Pick
// 1. Create a Student interface with name, age, course and city.
// 2. Use Pick to select only name and course.
{
  interface Student {
    name: string,
    Age: number,
    Course: string,
    City: string
  }

  type student = Pick<Student, "name" | "Course">

  let student1: student = {
    name: "Bhavy",
    Course: "Bscit"
  }

  console.log(student1);

}
// 3. Create an Employee interface with id, name, salary and department.
// 4. Use Pick to select id and salary.

{
  interface Employee {
    id: number,
    name: string,
    salary: number,
    department: string
  }

  type employee = Pick<Employee, "id" | "salary">

  let Employee1: employee = {
    id: 102,
    salary: 20000
  }

  console.log(Employee1);
}


// Omit
// 1. Create a Student interface with name, age, course and city.
// 2. Use Omit to remove age.
{
  interface Student {
    name : string;
    Age : number;
    Course : string;
    City : string
  }

  type Studentinfo = Omit<Student , "Age">

  let student1 : Studentinfo={
    name:"Bhavy",
    // Age : 19,
    Course:"Bscit",
    City:"Surat"
  }

console.log(student1);

}
// 3. Create an Employee interface with id, name, salary and department.
// 4. Remove id and department using Omit.

{
  interface Emnployee {
    Id: number
    Name : string
    salary : number
    Department : string
  }

  type Employeeinfo = Omit<Emnployee , "Id" | "Department">

  let Employee1 : Employeeinfo = {
    Name : "Bhavy",
    salary: 20000,


  } 

  console.log(Employee1);
  
}

// Record
// [ ] Task 1. Create a Record<string, string> for student details.

{
  type student = Record<string | number , string>

  let student1 : student = {
    name : "Bhavy",
    Course : "Bscit",
  }

  console.log(student1);
  
}


// [ ] Task 2. Create a Record<string, number> for product prices.
{
  type Product = Record<string , number>
  
  let product1 : Product = {
    Mobile:20000,
    Laptop : 1020000,
  }

  console.log(product1);
  
}

// [ ] Task 3. Create a Record using keys name, age and city with string values.

{
  type student = "Name" | "Age" | "City"

  type marks = Record<student, number | string>

  let Student1 : marks ={
    Name : "Bhavy",
    Age : 19,
    City : "Surat"
  }

  console.log(Student1);
  
}

// [ ] Task 4. Create a Record using subjects HTML, CSS and JavaScript with number values.

{
  type subject = "HTML" | "CSS" | "Javascript"

  type marks = Record<subject, number>

  let Student1 : marks ={
    HTML : 89,
    CSS : 90,
    Javascript : 100
  }

  console.log(Student1);
  
}