// Task 8 – Employee Management System (React Props)
// Objective: Create a reusable EmployeeCard component and display 4 employees using props.
// 1. Requirements
// - Employee name
// - Employee ID
// - Salary
// - Department
// - Pass all details using props.
// - Display 4 different employees.

function EmployeeCard(props) {
    return (
        <div className="employee-card management-card">
            <div className="employee-header">
                <div className="card-avatar employee-avatar">{props.name.charAt(0)}</div>
                <span className="employee-id">#{props.id}</span>
            </div>
            <h2>{props.name}</h2>
            <p><span>Salary</span>₹{props.salary.toLocaleString("en-IN")}</p>
            <p><span>Department</span>{props.department}</p>
        </div>
    );
}

export default EmployeeCard;