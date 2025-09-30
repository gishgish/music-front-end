import React from "react";
import { popularServices } from "../data/siteData";
import PopularServiceCard from "../components/PopularServiceCard";

export default function PopularServices() {
  return (
    <section className="py-5 md:px-3 p-0 mt-5 items-center">
      <div className="container mx-auto md:px-4 px-3">
        <h2 className="text-3xl font-semibold mb-6">Popular Services</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 bg-[#f5f5f5] p-5 rounded-xl">
          {popularServices.map((service) => (
            <PopularServiceCard
              key={service.title}
              title={service.title}
              bgImage={service.bgImage}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
