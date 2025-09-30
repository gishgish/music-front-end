// src/components/TrustSection.jsx
import React from "react";
import { trustItems } from "../data/siteData";

export default function TrustSection() {
  return (
    <section className="py-12 container mx-auto md:px-7 px-3">
      <h2 className="text-3xl font-semibold mb-6 text-start">You can trust us</h2>
      
      <div className="grid md:grid-cols-3 gap-6">
        {trustItems.map((item) => (
          <div
            key={item.title}
            className="border border-black rounded-lg p-6 flex flex-col items-start text-start shadow-md hover:shadow-lg transition"
          >
            {/* Icon */}
            <img
              src={item.icon}
              alt={item.title}
              className="w-16 h-16 mb-4 object-contain"
            />
            
            {/* Title */}
            <p className="text-lg font-medium">{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
