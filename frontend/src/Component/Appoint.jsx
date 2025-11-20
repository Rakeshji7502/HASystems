import React from "react";
import { useForm } from "react-hook-form"
import axios from "axios"
const Appoint = () => {
    const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const onSubmit= async(data) => {
     
    try{
        const res = axios.post('http://localhost:4000/patient/addPatient',data)
        alert('Appointment Booked')
    }
    catch(err){
        alert('Interal Error')
        console.log(err)
    }
 
  }
  return (
    <>
      <div className="w-full h-screen bg-base-200 rounded-2xl flex justify-center items-center mt-10">
        <div className="w-110 h-auto m-5 bg-base-200 rounded shadow">
          <h1 className="text-2xl font-semibold text-center text-gray-500 mt-2">
            Appointment :-
          </h1>
          <form
            action=""
            method="post"
            className="mt-1 flex flex-col justify-center p-10"
            onSubmit={handleSubmit(onSubmit)}
          >
            <label className="floating-label w-full ">
              <input
                type="text"
                placeholder="Patient Name"
                className="input input-md w-full mb-5"
                {...register("Patient", { required: true })}
              />
              <span>Patient</span>
            </label>
            <label className="floating-label w-full ">
              <input
                type="text"
                placeholder="Patient age"
                className="input input-md w-full mb-5"
                 {...register("age", { required: true })}
              />
              <span>Patient age</span>
            </label>
            <select defaultValue="Gender" className="select w-full mb-5"
            {...register("gen", { required: true })}>
              <option disabled={true}>Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <h1 className="mb-2">Reffer to Dr. :</h1>
            <select defaultValue="Appoint with" className="select w-full mb-5"
             {...register("appo", { required: true })}>
              <option disabled={true}>Appoint with</option>
              <option>Dr.John Doe</option>
              <option>Dr.B.P.Sharma</option>
              <option>Dr.G.M. Garg</option>
              <option>Dr.O.P. Khary</option>
              <option>Dr.Libin Jackob</option>
              <option>Dr.Shushant Sahu</option>
            </select>
             <h1 className="mb-2">Department :</h1>
            <select defaultValue="Department" className="select w-full mb-5"
            {...register("dep", { required: true })}>
              <option disabled={true}>Department</option>
              <option>OPD</option>
              <option>Cordiology</option>
              <option>Oncology</option>
              <option>Pediatrition</option>
              <option>Neurology</option>
              <option>Orthopedics</option>
            </select>
            <h1 className="mb-2">Appointment Date and Time</h1>
            <label htmlFor="appotime" >
                <input type="datetime-local" className="input w-full mb-5" 
                {...register("date", { required: true })}/>
            </label>
            <input type="submit" value="Create Appointment" className="btn btn-primary"/>
          </form>
        </div>
      </div>
    </>
  );
};

export default Appoint;
