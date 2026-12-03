function DoctorCard({
  name,
  salary,
  gender,
  age,
  specialization
}) {
  return (
    <div
      style={{
        border: "1px solid black",
        borderRadius: "5px",
        width: "25%",
        padding: "15px",
        boxSizing: "border-box"
      }}
    >
      <h3>Name : {name}</h3>
      <h3>Salary : {salary}</h3>
      <h3>Gender : {gender}</h3>
      <h3>Age : {age}</h3>
      <h3>Specialization : {specialization}</h3>
    </div>
  );
}

export default DoctorCard;