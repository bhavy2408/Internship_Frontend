// Q2. Employee Details
// Create an Employee component.

// Requirements:
// - Employee name
// - Employee ID
// - Monthly salary
// - Department
// - Calculate annual salary.
// - Display all details.

function Employee() {
  const Employeename = "Bhavy";
  const EmployeeID = 108;
  const Monthlysalary = 20000;
  const Department = "Testing";

  return (
    <div>
        <h2>Employee Details</h2>
        <p>Employee Name : {Employeename}</p>
        <p>Employee ID : {EmployeeID}</p>
        <p>Employee Montly Salary : {Monthlysalary}</p>
        <p>Employee Department : {Department}</p>
        <p>Annual Salary : {Monthlysalary * 12}</p>
    </div>
  )
}

export default Employee
