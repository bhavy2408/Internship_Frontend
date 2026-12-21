// 1. Create variables for your name, age, city and student status.


{
    let Name : string = "bhavy"
    let age : number = 19
    let city : string = "surat"
    let isStudent : boolean = true
    
    console.log("Variable 1");
    console.log(Name , age , city , isStudent);
    
    
}

// 2. Create a string array containing five subject names.
{
    let subjects : string[] = [
        "Maths",
        "Science",
        "English",
        "Gujarati",
        "Social Science"
    ]

    console.log(subjects);
    
}


// 3. Create a number array containing five marks.
{
    let marks : Number[] = [12,23,25,52,70]

    console.log(marks);
    
}
// 4. Create a student object with name, age and course.
{
    let Student : {
        Name : string,
        age : number,
        Course : string
    }={
        Name : "Bhavy",
        age : 19,
        Course : "full Stack"
    }

    console.log(Student);
    
    
}
// 5. Create a tuple containing name, age and isStudent.
{
    let student : [string , number , boolean] = [
        "Bhavy",
        19,
        true
    ]
    console.log(student);
    
}

// 6. Create an enum for five weekdays.
{
    enum weekdays {
        Monday,
        Tuesday,
        Wednesday,
        Thursday,
        Friday,
        Saturday,
        Sunday
    }

    console.log(weekdays.Monday);
    console.log(weekdays);
    
    
}
// 7. Create a function to calculate two numbers.

{
    function add(a : number , b:number ):number{
        return a + b;
    }

    console.log(add(10 , 5));
    
}
// 8. Demonstrate any and unknown.

{
    let value1 : any = "Hello"
    value1 = 100
    value1 = true

    console.log(value1);
    
    let value2 : unknown = "Hello"
    
    if(value2 === "Hello"){
        console.log(value2.toUpperCase());
    }
}
// 9. Create a function with a void return type.
{
    function greet() : void {
        console.log("void ");
        
    }

    greet()
}

// 10. Create a function with a never return type.
{
    function throwError(message : string) : never {
        throw new Error (message)
    };
    
}


