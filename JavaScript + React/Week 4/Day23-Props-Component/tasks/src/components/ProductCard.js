// Task 7 – Product Management
// Create a ProductCard component.

// Requirements:
// 1. Product name
// 2. Product price
// 3. Product category
// 4. Product availability
// 5. Use conditional rendering:
//    - Available
//    - Out of Stock
// 6. Display 5 different products using props.

function ProductCard(props){
    return(
        <div className="product-card management-card">
            <div className="product-top">
                <span className="product-category">{props.category}</span>
                <span className={`status-pill ${props.available ? "available" : "out-of-stock"}`}>
                    {props.available ? "Available" : "Out of Stock"}
                </span>
            </div>
            <h3>{props.name}</h3>
            <p className="product-price">₹{props.price.toLocaleString("en-IN")}</p>
        </div>
    )
}

export default ProductCard