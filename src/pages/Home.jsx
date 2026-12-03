import { useState } from "react";
import DoctorCard from "../component/DoctorCard";

function Home() {
  let [searchDoctor, setSearchDoctor] = useState("");

  let doctorData = [
    {
      id: 1,
      name: "Tarun",
      age: 26,
      salary: 4000000,
      gender: "Male",
      specialization: "cardio"
    },
    {
      id: 2,
      name: "Sai",
      age: 26,
      salary: 7000000,
      gender: "Male",
      specialization: "Muscles"
    },
    {
      id: 3,
      name: "Ganesh",
      age: 26,
      salary: 4000000,
      gender: "Male",
      specialization: "Bones"
    },
    {
      id: 4,
      name: "Punarvika",
      age: 26,
      salary: 7000000,
      gender: "Female",
      specialization: "Blood Pressure"
    }
  ];

  let filterDoctor = doctorData.filter((d) => {
    return d.name.toLowerCase().includes(searchDoctor.toLowerCase());
  });

  let container = {
    display: "flex",
    justifyContent: "flex-start",
    flexWrap: "wrap",
    gap: "20px",
    margin: "10px"
  };

  return (
    <div>
      <center>
        <label style={{ fontSize: "25px" }}>
          Search for Doctor :
        </label>

        <input
          type="text"
          name="search"
          id="search"
          onChange={(e) => setSearchDoctor(e.target.value)}
          style={{
            padding: "10px",
            width: "50%",
            borderRadius: "8px"
          }}
        />
      </center>

      <div style={container}>
        {filterDoctor.length > 0 ? (
          filterDoctor.map((d) => (
            <DoctorCard
              key={d.id}
              name={d.name}
              age={d.age}
              salary={d.salary}
              gender={d.gender}
              specialization={d.specialization}
            />
          ))
        ) : (
          <h1>No Doctor Found ...</h1>
        )}
      </div>
    </div>
  );
}

export default Home;