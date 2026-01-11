import React, { useEffect, useState } from "react";
import supabase from "./Services/Supabase";
import { useForm } from "react-hook-form";

function App() {
  const [employes, setEmployee] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const getData = async () => {
    setIsLoading(true);
    let { data: Employee, error } = await supabase
      .from("Employee")
      .select("*");

    setIsLoading(false);
    setEmployee(Employee);
  };

  useEffect(() => {
    getData();
  }, []);

  console.log(employes);

  const { handleSubmit, register } = useForm();
  console.log(useForm());

  function onSubmit(Emdata) {
    console.log(Emdata);
    async function postData() {
      const { data, error } = await supabase
        .from("Employee")
        .insert([{ Name: Emdata.name, Department: Emdata.Department }])
        .select();
    }
    postData();
  }

  async function deleteRec(id) {
    const { error } = await supabase
      .from("Employee")
      .delete()
      .eq("id", id);

    if (!error) {
      getData();
    }
  }

  async function updateRecord() {
    const { data, error } = await supabase
      .from('Employee')
      .upsert(
        { id: 1, Department: 'CEO' }, // include id for upsert to know which row to update
        { onConflict: ['id'] }        // tells Supabase to update if id already exists
      );


    if (!error) {
      getData(); // refresh table
    }
  }


  return (
    <div>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        employes.map((employee) => {
          return (
            <div key={employee.id} style={{ border: "1px solid #000" }}>
              <div>Name: {employee.Name}</div>{" "}
              <div>Depart: {employee.Department}</div>
              <div
                style={{ cursor: "pointer" }}
                onClick={() => deleteRec(employee.id)}
              >
                Delete
              </div>
            </div>
          );
        })
      )}
      <h2>Enter Employee data</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="Ename">Enter Employee Name</label>
        <input
          type="text"
          id="Ename"
          placeholder="Enter Name"
          {...register("name", { required: true })}
        />

        <label htmlFor="Ename">Select Department</label>
        <select {...register("Department")}>
          <option value="IT">Inormation Technology</option>
          <option value="HR">HR</option>
          <option value="Animation">Animation</option>
        </select>
        <button type="submit">Submit</button>
      </form>

      <button onClick={() => updateRecord()}>update record test</button>
    </div>
  );
}

export default App;
