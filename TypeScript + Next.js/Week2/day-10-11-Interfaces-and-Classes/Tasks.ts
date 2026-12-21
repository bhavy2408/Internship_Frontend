{
    interface Student {
        name: string, 
        age:number,
        course:string
    }


    let student1 : Student = {
        name:"bhavy",
        age:19,
        course:"fullstack"
    }

    let student2 : Student = {
        name:"Hardik",
        age:20,
        course:"fullstack"
    }

    console.log(student1);
    console.log(student2);
    
}

{
  interface Student {
        name: string, 
        age:number,
        course:string,
        phone ?: number
    }

    let student1 : Student = {
        name:"Bhavy",
        age:19,
        course:"fullstack",
     
    }

    let student2 : Student = {
        name:"Hardik",
        age:20,
        course:"fullstack",
        phone : 121212121
    }

     console.log(student1);
    console.log(student2);

}

{
    interface Product {
        readonly ID : number,
        Name : string
    }

    let product1 : Product ={
        ID : 101,
        Name : "BHavy"
    }

    product1.Name = "HArdik"
    // product1.ID = 103
    console.log(product1);
}

{
    interface person {
        name : string,
        age : number 
    }
    
    interface Employee extends person {
        ID : number,
        salary : number
    }

    let Employee1 : Employee = {
        name : "Bhavy",
        age : 19,
        ID : 102,
        salary : 20000
    }

    console.log(Employee1);
    
}

{
    interface Calculator {
        add(a:number , b:number):number
        sub(a:number , b:number):number
        mul(a:number , b:number):number
        div(a:number , b:number):number
    }

    const calcutate : Calculator = {
        add(a,b){
            return a+b;
        },

        sub(a,b){
            return a-b
        },

        mul(a,b){
            return a*b
        },

        div(a,b){
            return a/b
        }
    }

    console.log(calcutate.add(10 , 5));
    console.log(calcutate.sub(10 , 5));
    console.log(calcutate.mul(10 , 5));
    console.log(calcutate.div(10 , 5));
    
}

{
    class BankAccount {
        private  balance : number;
        public name : string ;


        constructor(name : string ,balance : number){
            this.balance = balance
            this.name = name
        }

        public deposite(amount : number) : void {
            this.balance += amount
            console.log("Deposited :- ",amount);
            console.log("Balance :- ",this.balance);
            
        }
        
        public Withdraw(amount:number) : void{
            this.balance -= amount
            console.log("Withdraw :- ",amount);
            console.log("Balance :- ",this.balance);
        }

        public showBalance() : void{
            console.log("Name :- ",this.name);
            console.log("Balance :- ",this.balance);
            
        }
    }

    const Account = new BankAccount( "Bhavy",200000)
    Account.showBalance()
    Account.deposite(2000)
    Account.Withdraw(500000)
    Account.deposite(98000)
    Account.deposite(200000)
}

{
    class Animal{
        name : string

        constructor(name : string){
            this.name = name
        }

        eat():void{
            console.log(this.name , "is eating");
        }
    }

    class Dog extends Animal {
        bark() : void {
            console.log(this.name , "is Barking");
            
        } 
    }

    let Dog1 = new Dog("tommy")

    Dog1.eat()
    Dog1.bark()
}


{
    interface Vehical {
        brand:string,
        speed:number,

        start():void
    }

    class Car implements Vehical{
        brand : string;
        speed : number

        constructor(brand : string , speed : number) {
                this.brand = brand
                this.speed = speed
        }

        start():void{
            console.log(this.brand,"Car Started");
            
        }

    }

    let car1 = new Car("toyota" , 250)

    car1.start()
    console.log("speed :- ",car1.speed);
    
}