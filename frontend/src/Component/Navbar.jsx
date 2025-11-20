import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm fixed top-0 z-10">
        <div className="flex-1">
          <Link to='/' className=" text-xl text-center cursor-pointer font-semibold">Hospital Appointment System</Link>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            <li>
             <Link to='/registration'> Registrations</Link>
            </li>

            <li>
              <Link to='/appointment'> Appointment</Link>
            </li>

            
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
