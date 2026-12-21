// Task 1 – Change Heading

// Requirements:
// 1. Create an HTML heading.
// 2. Select it using getElementById().
// 3. Change its text using innerText.
// 4. Change its color using style.color.

{
    let heading = document.getElementById("Heading")

    heading.innerText = `Hello Bhavy`
    heading.style.color = "red";
}

// Task 2 – Background Color Changer

// Requirements:
// 1. Create three buttons: Red, Green and Blue.
// 2. Use click events.
// 3. Change the page background according to the clicked button.

{
    let red = document.getElementById("red")
    let green = document.getElementById("green")
    let blue = document.getElementById("blue")

    red.addEventListener("click" , ()=> {
        document.body.style.backgroundColor = "red"
    })

    green.addEventListener("click" , ()=> {
        document.body.style.backgroundColor = "green"
    })

    blue.addEventListener("click" , () => {
        document.body.style.backgroundColor = "blue"
    })
}

// Task 3 – Live Text Preview

// Requirements:
// 1. Create an input field.
// 2. Display the entered text inside a paragraph.
// 3. Use the input event.
// 4. Display a message if the input is empty.

{
    let message = document.getElementById("input")
    let output = document.getElementById("output")

    message.addEventListener("input" ,() => {
        const name = message.value.trim();

        if(message == " "){
            output.innerText = "Enter your name"
        }else{
            output.innerText = `Welcome ${name}`
        }
    })
}

// Intermediate Level
// Task 4 – Character Counter

// Requirements:
// 1. Create a textarea.
// 2. Count the entered characters.
// 3. Display the total character count.
// 4. Set a maximum limit of 100 characters.
// 5. Display remaining characters.

{
    let textarea = document.getElementById("text")
    let totalCharacters = document.getElementById("Total")
    let Remainingcharacters = document.getElementById("remaining")

    let Maxlength = 150
    textarea.addEventListener("input" , () => {
        let currentlenght = textarea.value.length;
        let remainiglenght = Maxlength - currentlenght;

        totalCharacters.innerText = `Total Character : ${currentlenght}`

        Remainingcharacters.innerText = `Remaining Characters : ${remainiglenght}`
    })
}

// Task 5 – Password Show/Hide

// Requirements:
// 1. Create a password input.
// 2. Create a Show/Hide button.
// 3. On clicking Show, display the password.
// 4. On clicking Hide, hide the password.

{   
    let password = document.getElementById("password")
    let togglebtn = document.getElementById("togglebtn")

    togglebtn.addEventListener("click" , ()=>{
        if(password.type == "password"){
            password.type = "text"
            togglebtn.innerText = "hide"
        }else{
            password.type = "Password"
            togglebtn.innerText = "show"
        }
    })
}

// Task 6 – Dynamic Student List

// Requirements:
// 1. Create an input for student names.
// 2. Create an Add Student button.
// 3. Add students dynamically using createElement().
// 4. Display all student names.
// 5. Add a Delete button for each student.
// 6. Remove students using remove().

// Select Elements

const studentName = document.getElementById("studentName");

const addBtn = document.getElementById("addBtn");

const studentList = document.getElementById("studentList");

// Add Student Function

const addStudent = () => {

    const name = studentName.value.trim();

    if (name === "") {

        alert("Please enter student name!");

        return;

    }

    // Create List Item

    const li = document.createElement("li");

    li.innerText = name + " ";

    // Create Delete Button

    const deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    // Delete Event

    deleteBtn.addEventListener("click", () => {

        li.remove();

    });

    // Add Button to List Item

    li.appendChild(deleteBtn);

    // Add Student to List

    studentList.appendChild(li);

    // Clear Input

    studentName.value = "";

};

// Add Button Event

addBtn.addEventListener("click", addStudent);