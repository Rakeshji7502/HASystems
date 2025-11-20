import React from 'react'

const Registration = () => {
  return (
    <>
    <div className="w-full h-screen bg-base-200 flex justify-center items-center">
        <div className="w-110 h-auto mb-5 rounded bg-base-200 shadow">
        <h1 className='text-center font-semibold text-2xl mt-5 text-gray-500 '>Doctor Registration:</h1>
        <form
            action=""
            method="post"
            className="mt-1 flex flex-col justify-center p-10"
          >
            <label className="floating-label w-full ">
              <input
                type="text"
                placeholder="Doctor full Name"
                className="input input-md w-full mb-5"
              />
              <span>Doctor</span>
            </label>
            <label className="floating-label w-full ">
              <input
                type="text"
                placeholder=" age"
                className="input input-md w-full mb-5"
              />
              <span>Age</span>
            </label>
            <select defaultValue="Gender" className="select w-full mb-5">
              <option disabled={true}>Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          
         
             <h1 className="mb-2">Department :</h1>
            <select defaultValue="Department" className="select w-full mb-5">
              <option disabled={true}>Department</option>
              <option>OPD</option>
              <option>Cordiology</option>
              <option>Oncology</option>
              <option>Pediatrition</option>
              <option>Neurology</option>
              <option>Orthopedics</option>
            </select>
            <h1 className="mb-2">Date of Joining</h1>
            <input type="date" className="input w-full mb-5" />
            <input type="button" value="Create Appointment" className="btn btn-primary"/>
          </form>
        </div>
    </div>
    </>
  )
}

export default Registration
