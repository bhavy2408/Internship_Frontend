{
  type Employee = {
    ID: number
    Name: string
    Age: number
    Salary: number
  }

  let Employee1: Employee = {
    ID: 101,
    Name: 'Bhavy',
    Age: 19,
    Salary: 20000
  }

  let Employee2: Employee = {
    ID: 102,
    Name: 'Meet',
    Age: 20,
    Salary: 30000
  }

  console.log(Employee1)
  console.log(Employee2)
}

{
  type Product = {
    productId: number
    productName: string
    price: number
    category: string
  }

  let Product1: Product = {
    productId: 101,
    productName: 'Keyboard',
    price: 1200,
    category: 'Electronic'
  }

  let Product2: Product = {
    productId: 102,
    productName: 'Keyboard',
    price: 1300,
    category: 'Electronic'
  }

  let Product3: Product = {
    productId: 103,
    productName: 'Keyboard',
    price: 1400,
    category: 'Electronic'
  }

  console.log(Product1)
  console.log(Product2)
  console.log(Product3)
}

{
  type ID = number | string

  let ID1: ID = 102
  let ID2: ID = 'STU103'

  console.log(ID1)
  console.log(ID2)
}

{
  type PaymentStatus = 'Pending' | 'Completed' | 'Failed'

  let Payment1: PaymentStatus = 'Pending'
  let Payment2: PaymentStatus = 'Completed'
  let Payment3: PaymentStatus = 'Failed'

  console.log(Payment1)
  console.log(Payment2)
  console.log(Payment3)
}

{
  type personalDetails = {
    name: string
    age: number
    city: string
  }

  type Jobdetails = {
    employeeId: number
    department: string
    salary: number
  }

  type Employee = personalDetails & Jobdetails

  let Employee1: Employee = {
    name: 'Bhavy',
    age: 19,
    city: 'Surat',
    employeeId: 101,
    department: 'IT',
    salary: 25000
  }

  console.log('Employee Details')
  console.log('---------------------')

  console.log('Name:', Employee1.name)
  console.log('Age:', Employee1.age)
  console.log('City:', Employee1.city)
  console.log('Employee ID:', Employee1.employeeId)
  console.log('Department:', Employee1.department)
  console.log('Salary:', Employee1.salary)
}


{
  
  function displayValue (value : string | number){
    return value
  }  

 console.log(displayValue("bhavy")) 
  console.log(displayValue(19)) 
}

