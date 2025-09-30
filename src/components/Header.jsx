import React, { useState } from "react";
import { Link } from "react-router-dom";
import { navLinks } from "../data/siteData";
import { FaBars, FaTimes, FaUserPlus, FaSignInAlt } from "react-icons/fa";
import { IoIosLogIn } from "react-icons/io";
import { TiUserAddOutline } from "react-icons/ti";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white fixed w-full z-50 font-semibold text-lg">
      <div className="container mx-auto flex justify-between items-center md:px-7 md:py-3 py-2 px-3">
        <Link to="/" className="text-xl font-bold">
          Base
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6 gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-gray-700 hover:text-black"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex space-x-4 font-semibold">
          <button className="flex items-center px-5 py-2 border border-black rounded-full hover:bg-gray-50 transition">
            {/* <FaUserPlus className="mr-2" /> */}
            <TiUserAddOutline className="mr-2 text-3xl" />
            Sign Up
          </button>
          <button className="flex items-center px-5 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition">
           
            <IoIosLogIn className="mr-2 text-2xl" />
            Login
          </button>
        </div>

        {/* Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="block px-4 py-2 hover:bg-gray-100"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          {/* Mobile Auth Buttons */}
          <div className="px-4 py-3 border-t flex flex-col space-y-3">
            <button className="flex items-center justify-center border rounded-full py-2 hover:bg-gray-50 transition font-bold">
              <TiUserAddOutline className="mr-2 text-2xl" />
              Sign Up
            </button>
            <button className="flex items-center justify-center bg-black text-white rounded-full py-2 hover:bg-gray-800 transition font-bold">
              <IoIosLogIn className="mr-2 text-3xl" />
              Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
