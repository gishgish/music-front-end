import React from "react";
import { FaStar } from "react-icons/fa";
import OfferBanner from "./OfferBanner";

export default function CreativeCard({ name, role, rating, tags, image, logos }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Creative Main Image */}
      <img src={image} alt={name} className="w-full h-70 object-fill" />

      {/* Info */}
      <div className="md:p-4">
        <h3 className="text-lg font-bold">{name}</h3>

        {/* Role & Rating inside ONE green background */}
        <div className="inline-flex items-center gap-3 text-sm mt-2 bg-black text-white px-4 py-2 rounded-full">
          <span>{role}</span>
          <span className="flex items-center">
            <FaStar className="mr-1 text-yellow-300" /> {rating}
          </span>
        </div>

        {/* Tags (now images only) */}
        <div className="flex flex-row gap-2 mt-3">
          {tags.map((tag, idx) => (
            <img
              key={idx}
              src={tag.image}
              alt={tag.label}
              title={tag.label}
              className="h-30 w-30 object-contain rounded"
            />
          ))}
        </div>

        {/* Logos */}
        <div className="flex flex-wrap gap-2 mt-4">
          {logos?.map((logo, idx) => (
            <img
              key={idx}
              src={logo}
              alt="Logo"
              className="h-10 object-contain"
            />
          ))}
        </div>

        {/* Button */}
        <button className="w-full mt-4 bg-gradient-to-r from-[#010101] to-[#22AAA1] text-white py-2 rounded-full hover:bg-[#0f4a47] transition">
          View Profile
        </button>
      </div>

      
    </div>
  );
}
