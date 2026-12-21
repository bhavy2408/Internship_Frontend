function Student(){
    const Name = "Bhavy"
    const Age = 19
    const College = "Sutex"
    const City = "Surat"
    return(
        <div>
            <h2>Student Component</h2>
            <p>Name : {Name}y</p>
            <p>Age : {Age}</p>
            <p>College : {College}</p>
            <p>City : {City}</p>
            <p>Status : {Age >= 18 ? "Adult": "Minor"}</p>
        </div>  
    )
}

export default Student