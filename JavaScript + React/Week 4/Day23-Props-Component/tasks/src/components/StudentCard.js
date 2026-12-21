// Q6. Student Props
// Create a StudentCard component.

// Requirements:
// - Receive name, age, course and city through props.
// - Display student information.
// - Pass details of 4 different students from App.js.

function Student (props){
    return(
        <div className="student-card management-card">
            <div className="card-avatar student-avatar">{props.name.charAt(0)}</div>
            <h2>{props.name}</h2>
            <p><span>Age</span>{props.age}</p>
            <p><span>Course</span>{props.course}</p>
            <p><span>City</span>{props.city}</p>
        </div>
    )
}
export default Student