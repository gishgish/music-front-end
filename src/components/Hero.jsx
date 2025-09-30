import React from "react";
import { heroContent } from "../data/siteData";
import { FaSearch } from "react-icons/fa";
import { LuSearch } from "react-icons/lu";

export default function Hero() {
  return (
    <section className="min-h-[600px] bg-gradient-to-b from-[#010101] to-[#092826] text-white flex items-center justify-center relative">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-6 text-center md:text-left">
          {/* Left image */}
          <div className="hidden md:flex justify-start col-span-1">
            <img
              src={heroContent.imageLeft}
              alt="Left visual"
              className="w-auto max-w-[250px] h-auto object-contain"
            />
          </div>

          {/* Center content */}
          <div className="col-span-3">
            <h1 className="text-[30px] md:text-5xl font-bold mb-4 text-center">
              {heroContent.title}
            </h1>
            <p className="text-gray-300 mb-8 text-center text-xl md:p-0 p-4">
              {heroContent.subtitle}
            </p>

            {/* Centered Input + Button */}
            <div className="md:flex justify-center items-center gap-5 mx-auto  max-w-2xl">
              {/* Input with icon */}
              <div className="relative flex-1 gap-5">
                <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-black" />
                <input
                  type="text"
                  placeholder={heroContent.placeholder}
                  className="md:w-full w-[300px] pl-10 pr-4 py-3 rounded-full text-black"
                />
              </div>

              {/* Search button */}
              <button className="bg-white text-black px-12 py-3 md:mt-0 mt-5 rounded-full hover:bg-gray-100 transition font-bold">
                Search
              </button>
            </div>
          </div>

          {/* Right image */}
          <div className="hidden md:flex justify-end col-span-1">
            <img
              src={heroContent.imageRight}
              alt="Right visual"
              className="w-auto max-w-[250px] h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
