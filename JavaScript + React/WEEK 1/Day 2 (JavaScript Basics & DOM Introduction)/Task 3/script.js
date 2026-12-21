let heading = document.getElementById("heading")
let button = document.getElementById("Btn")
let resetbtn = document.getElementById("Reset")
button.addEventListener("click" , function(){
    heading.innerText = "Welcome to JavaScript DOM!"
})

resetbtn.addEventListener("click",function(){
    heading.innerText="Hello World"
})

