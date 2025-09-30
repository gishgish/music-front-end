import React from "react";

export default function PopularServiceCard({ title, bgImage, icon }) {
  return (
    <div
      className="relative rounded-xl overflow-hidden w-full h-48 cursor-pointer"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Title at top-left */}
      <h3 className="absolute top-3 left-3 text-white text-lg font-semibold drop-shadow-md">
        {title}
      </h3>

      {/* Larger Icon slightly outside bottom-right */}
      <div className="absolute -bottom-6 -right-6">
        <img
          src={icon}
          alt={`${title} icon`}
          className="w-28 h-28 object-contain"
        />
      </div>
    </div>
  );
}
