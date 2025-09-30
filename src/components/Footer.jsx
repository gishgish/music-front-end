import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";
import { FiFacebook } from "react-icons/fi";
import { LuTwitter } from "react-icons/lu";
import { FiYoutube } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-6 px-8">
      {/* Top Row: Brand, Nav Links, Social Icons */}
      <div className="container md:mx-auto mx-0  flex flex-col md:flex-row justify-between items-center md:items-start space-y-6 md:space-y-0">
        
        {/* Logo / Brand */}
        <p className="text-lg font-bold">BASE</p>

        {/* Navigation Links */}
        <div className="space-x-4 md:items-center flex justify-between md:gap-0 gap-[50px]">
          <Link to="#" className="hover:text-gray-400">About</Link>
          <Link to="#" className="hover:text-gray-400">Contact</Link>
          <Link to="#" className="hover:text-gray-400">Legal</Link>
        </div>

        {/* Social Icons (right-most) */}
        <div className="md:flex flex justify-evenly  space-x-4 text-gray-400 md:text-lg text-4xl md:gap-0 gap-[30px]">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            <FiFacebook />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            <LuTwitter />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            <FiYoutube />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            <FaInstagram />
          </a>
        </div>
      </div>

      {/* Bottom Row: Terms & Conditions */}
      <div className="container mx-auto text-start text-sm text-gray-400 flex md:flex-row flex-col items-center md:mt-0 mt-5 ">
        <p>Terms and Conditions | <Link to="/terms" className="hover:text-white md:mt-0 mt-5">Privacy Policy</Link></p>
        <p className="md:mt-0 mt-5 md:hidden flex">CopyRight. All Rights Reserved</p>
      </div>
    </footer>
  );
}
