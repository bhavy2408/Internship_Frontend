function JSXExpressions(){
    const num1 = 50
    const num2 = 10

    return(
        <div>
            <h2>Calculator</h2>
            <p>Sum : {num1 + num2}</p>
            <p>Subtraction : {num1 - num2}</p>
            <p>Multiplication : {num1 * num2}</p>
            <p>Division : {num1 / num2}</p>
            <p>Modulus : {num1 % num2}</p>
        </div>
    )
}

export default JSXExpressions