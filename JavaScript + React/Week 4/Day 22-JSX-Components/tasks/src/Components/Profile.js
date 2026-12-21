// Q4. My Profile
// Create a functional component called Profile.

// Requirements:
// - Name
// - Age
// - City
// - College
// - Skills array
// - Display skills using .join().

function Profile(){
    const Name = "Bhavy"
    const Age = 19
    const City = "Surat"
    const College = "Sutex"
    const Skill = ["HTML","CSS","Tailwind","Bootstrap","JavaScript","React.JS","TypeScript"]

    return(
        <div>
            <h2>Profile</h2>
            <p>Name : {Name}</p>
            <p>Age : {Age}</p>
            <p>City : {City}</p>
            <p>College : {College}</p>
            <p>Skill : {Skill.join(", ")}</p>
        </div>
    )
}
export default Profile