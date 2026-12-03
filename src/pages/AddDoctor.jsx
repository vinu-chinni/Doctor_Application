import { useState } from "react";

function AddDoctor() {
    let [name, setName] = useState("");
    let [salary, setSalary] = useState("");
    let [age, setAge] = useState("");
    let [gender, setGender] = useState("");
    let [specialization, setSpecialization] = useState("");

    let handleData = (e) => {
        e.preventDefault()
        console.log("Name :" + name)
        console.log("Salary :" + salary)
        console.log("Age :" + age)
        console.log("Gender :" + gender)
        console.log("Specialization :" + specialization)

        setName("")
        setGender("")
        setSalary("")
        setSpecialization("")
        setAge("")
    }
    return (
        <>
            <form onSubmit={handleData}>
                <h1>Add Doctor</h1>
                <input type="text" name="name" value={name} placeholder="Enter your Name" onChange={(e) => { setName(e.target.value) }} /> <br /><br />
                <input type="text" name="salary" value={salary} placeholder="Enter your Salary" onChange={(e) => { setSalary(e.target.value) }} /> <br /><br />
                <input type="text" name="age" value={age} placeholder="Enter your Age" onChange={(e) => { setAge(e.target.value) }} /> <br /><br />
                <input type="text" name="gender" value={gender} placeholder="Enter your Gender" onChange={(e) => { setGender(e.target.value) }} /> <br /><br />
                <input type="text" name="specialization" value={specialization} placeholder="Enter your Specialization" onChange={(e) => { setSpecialization(e.target.value) }} /> <br /><br />
                <input type="submit" />
            </form>
        </>
    )
}

export default AddDoctor;