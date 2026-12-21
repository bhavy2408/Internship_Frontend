// 1. Create a student object with name, age, and city.

{
  console.log("---------Task 1-------");

  let student = {
    Name: "Bhavy",
    Age: 19,
    City: "Surat",
  };

  console.log(student);
}

// 2. Create a product object with name, price, and category.
{
  console.log("------Task 2------");

  let Product = {
    Name: "Amul",
    Price: 23,
    Category: "Milk",
  };

  console.log(Product);
}

// 3. Access object properties using dot notation.

{
  console.log("------Task 3------");

  let Product = {
    Name: "Amul",
    Price: 23,
    Category: "Milk",
  };

  console.log("Product Name : ", Product.Name);
  console.log("Product Price: ", Product.Price);
  console.log("Product Category : ", Product.Category);
}

// 4. Access properties using bracket notation.

{
  console.log("------Task 4------");

  let student = {
    Name: "Bhavy",
    Age: 19,
    City: "Surat",
  };

  console.log("Student Name : ", student["Name"]);
  console.log("Student Age : ", student["Age"]);
  console.log("Student City : ", student["City"]);
}

// 5. Add an email property to the student object.

{
  console.log("------Task 5------");

  let student = {
    Name: "Bhavy",
    Age: 19,
    City: "Surat",
  };

  student.Email = "Bhavy@gmail.com";

  console.log(student);
}

// 6. Update the student's age.

{
  console.log("------Task 6------");

  let student = {
    Name: "Bhavy",
    Age: 19,
    City: "Surat",
  };

  student.Age = 20;

  console.log(student);
}

// 7. Delete the city property.

{
  console.log("------Task 7------");

  let student = {
    Name: "Bhavy",
    Age: 19,
    City: "Surat",
  };

  student.Age = 20;

  delete student.City;

  console.log(student);
}

// 8. Print all object properties using for...in.

{
  console.log("------Task 8------");
  let student = {
    Name: "Bhavy",
    Age: 19,
    City: "Surat",
  };

  let Product = {
    Name: "Amul",
    Price: 23,
    Category: "Milk",
  };

  for (let key in student) {
    console.log(key, ":", student[key]);
  }

  for(let key in Product){
    console.log(key , ":" , Product[key]);     
  }
}

// 9. Create a nested object for student address.
{
    console.log("------Task 9------");
    let Student = {
        Name : "Bhavy",
        Age : 19,
        Add : {
            City:"Surat",
            State:"Gujarat",
            Country:"India"
        }
    }

    for(let key in Student){
        console.log(key , ":",Student[key]);
    }
}

// 10. Create an employee object and display all its details.
{
    console.log("------Task 10------");

    let Employee = {
        Name : "Bhavy",
        Dept : "It-Softeware",
        Salary : 50000,
        Add : {
            City:"Surat",
            State:"Gujarat",
            Country:"India"
        }
    }

    for (let key in Employee) {
        console.log(key , ":" , Employee[key]);
        
        
    }
}

