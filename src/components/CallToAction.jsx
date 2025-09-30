import React from "react";

export default function CallToAction() {
  return (
    <section className="relative py-16 text-white bg-contain bg-center">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#010101] to-[#146660]"></div>

      {/* Background image placed behind the left image */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden md:flex">
        <img
          src="/images/CallToActionImage2.png"
          alt="Decorative background"
          className="w-[800px] h-[800px] object-contain opacity-100 mx-[100px] mt-[70px] ml-[250px]"
        />
      </div>

      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center relative z-10">
        {/* Left Content */}
        <div className="md:w-1/2 space-y-6 relative md:p-[150px] ">
          <h2 className="md:text-3xl text-xl font-bold text-center md:text-left leading-snug">
            Do You Work In The <br/> Music Industry?
          </h2>
          <button className="bg-white text-black px-8 py-3 rounded-full border border-black font-bold hover:bg-gray-200 transition">
            Create an Account
          </button>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 mt-6 md:mt-0 relative z-10 p-4">
          <img
            src="/images/CallToActionImage.png"
            alt="Studio"
            className="rounded-lg shadow-md relative"
          />
        </div>
      </div>
    </section>
  );
}
