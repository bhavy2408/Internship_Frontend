
// Intersection
// [x] Task 1. Create two interfaces Person and Address. Combine them using &.
{
    interface person{
        name : string
        Age : number
    }

    interface Address{
        city : string
        State : string
        Country : string
    }

    type personalInfo = person & Address

    let Person1 : personalInfo = {
        name: "Bhavy",
        Age : 19,
        city: "Surat",
        State : "Gujarat",
        Country : "India" 
    }

    console.log(Person1);

}

// [x] Task 2. Create Product and Stock interfaces and combine them.
{
    interface Product {
        Name: string
        Review: number 
    }

    interface Stock {
        Price : number
        Quantity : number
    }

    type ProductInfo = Product & Stock

    let Product1 : ProductInfo = {
        Name : "Laptop",
        Review : 5,
        Price : 2000,
        Quantity : 56
    }

    console.log(Product1);
    
}
// [x] Task 3. Create three interfaces User, Account and Permission. Combine all three using intersection types.

{
    interface User {
        UserName : String,
        age : number
    }

    interface Account{
        Email:string
        Password : number
    }

    interface Permission{
        role : string
        isAdmin :boolean
    }

    type Userdetails = User & Account & Permission

    let User1 : Userdetails = {
        UserName : "BHavy",
        age : 19,
        Email: "Bhavy@gmail.com",
        Password:1234,
        role:"Testor",
        isAdmin : true
    }

    console.log(User1);   
}

// union
//Task 1. Create a function that accepts string or boolean.
{
    function display(value  : string | boolean):void{
        console.log(value);
    }

    display("bhavy")
    display(true)
}

// [ ] Task 2. Create a function that accepts number or string and displays the value.
{
    function display(value : number | String) :void{
        console.log(value);
    }
    display("bhavy")
    display(89)
}


