
import React from "react";
export default function OfferBanner() {
  return (
    <div className=" md:flex hidden relative max-w-[1450px] mx-auto bg-gradient-to-r from-[#010101] to-[#22AAA1] rounded-xl overflow-hidden md:p-10 text-white mt-8">
      {/* Background Image behind content */}
      <img
        src="/images/creatives/bannerimage.png"
        alt="Offer Banner Background"
        className="absolute inset-0 w-full h-full object-contain opacity-100" // adjust opacity as needed
      />
      {/* Content on top */}
      <div className="relative flex flex-col md:flex-row items-center justify-between">
        {/* Left Text */}
        <h2 className="text-2xl md:text-3xl font-bold max-w-md text-center md:text-left">
          Looking for someone who's not on the platform?
        </h2>
        {/* Right Button */}
        <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-medium hover:bg-gray-100 transition mt-6 md:mt-0">
          Make Offer
        </button>
      </div>
    </div>
  );
}