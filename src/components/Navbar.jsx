import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between bg-slate-700 text-white py-2">
      <div className="logo">
        <span className=" font-bold text-xl mx-8">i task </span>
      </div>
      <ul className="flex gap-8">
        <li className="cursor-pointer hover:font-bold transition-all">Home</li>
        <li className="cursor-pointer hover:font-bold transition-all">your task</li>
      </ul>
    </nav>
  );
};

export default Navbar;
