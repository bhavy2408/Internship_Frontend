// 9. Mini Project – Student Marks Management
// Requirements:
// 1. Store student name, age and course.
// 2. Store marks for five subjects.
// 3. Calculate total marks.
// 4. Calculate average marks.
// 5. Find the highest and lowest marks.
// 6. Check pass or fail (35 marks minimum per subject).
// 7. Display a complete student report.

{
    let Student : {
        Name : string,
        Age : Number,
        Course : string
    } = {
        Name : "Bhavy",
        Age : 19,
        Course : "full Stack"
    }

    let Subject:string[] = [
        "Html",
        "Css",
        "JavaScript",
        "React.js",
        "Node.js"
    ] 

    let Marks : number[]= [85 , 45 , 69 , 79 , 99]

    function Total(marks : number[]) : number{
        return marks.reduce((Total,mark)=>Total+mark,0)
    }

    function Averagemarks(marks : number[]):number{
        return Total(marks)/marks.length;
    }

    function highest(marks : number[]):number{
        return Math.max(...marks)
    }

    function Lowest(marks : number[]):number{
        return Math.min(...Marks)
    }

    function Result(marks : number[]):string{
        let ispassed : boolean = marks.every(mark => mark >= 35)

        return ispassed ? "Passed" : "Failed"

    }

    function display() : void {
         console.log("========== STUDENT REPORT ==========");

    console.log("Student Name:", Student.Name);
    console.log("Age:", Student.Age);
    console.log("Course:", Student.Course);

    console.log("\n---------- SUBJECT MARKS ----------");

    Subject.forEach((subject , index)=>{
        console.log(`${subject} : ${Marks[index]}`);
        
    })
    

    console.log("\n---------- RESULT ----------");

    console.log("Total Marks:", Total(Marks));
    console.log("Average Marks:", Averagemarks(Marks));
    console.log("Highest Marks:", highest(Marks));
    console.log("Lowest Marks:", Lowest(Marks));
    console.log("Final Result:", Result(Marks));

    console.log("===================================");
    }


    display()
}   




