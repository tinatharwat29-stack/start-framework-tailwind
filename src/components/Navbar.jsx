import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar(){
  return (
    <nav className="fixed top-0 left-0 right-0 bg-slate-800 text-white z-50 shadow">
      <div className="container mx-auto px-6 py-6 flex items-center justify-between">
        <h1 className="text-3xl font-extrabold tracking-wider">START FRAMEWORK</h1>

        <ul className="flex gap-8 items-center text-sm font-semibold">
          <li>
            <NavLink to="/about" className={({isActive}) => isActive ? "bg-teal-500 px-4 py-2 rounded text-slate-900" : "hover:text-teal-300"}>
              ABOUT
            </NavLink>
          </li>
          <li>
            <NavLink to="/portfolio" className={({isActive}) => isActive ? "bg-teal-500 px-4 py-2 rounded text-slate-900" : "hover:text-teal-300"}>
              PORTFOLIO
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({isActive}) => isActive ? "bg-teal-500 px-4 py-2 rounded text-slate-900" : "hover:text-teal-300"}>
              CONTACT
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
