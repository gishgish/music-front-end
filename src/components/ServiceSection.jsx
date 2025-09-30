import React from "react";
import { servicesData, buttonAssets } from "../data/siteData";
import { FiChevronDown } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { MdKeyboardArrowLeft } from "react-icons/md";

export default function ServicesSection() {
  const navigate = useNavigate();

  return (
    <section className="max-w-[1490px] mx-auto px-4 py-12">
      {/* Heading with back button */}
      <div className="relative flex items-center justify-center mb-6 mt-12">
        <button
          onClick={() => navigate(-1)}
          className="absolute left-0 flex items-center text-gray-700 hover:text-black transition"
        >
          <MdKeyboardArrowLeft className="text-3xl" />
        </button>

        <h1 className="text-4xl font-bold">Services</h1>
      </div>

      <p className="text-black mb-8 text-center">
        Here are all the 1:1 sessions and digital assets currently available.
        Book instantly or make a custom offer
      </p>

      {/* Filters row */}
      <div className="flex flex-wrap justify-between gap-2 mb-12">
        <button className="flex items-center justify-between gap-10 w-[400px] px-8 py-3 text-lg bg-[#f5f5f5] rounded-full">
          Type
          <FiChevronDown className="h-5 text-gray-600" />
        </button>
        <button className="flex items-center justify-between gap-10 w-[400px] px-8 py-3 text-lg bg-[#f5f5f5] rounded-full">
          Duration
          <FiChevronDown className="h-5 text-gray-600" />
        </button>
        <button className="flex items-center justify-between gap-10 w-[400px] px-8 py-3 text-lg bg-[#f5f5f5] rounded-full">
          Price Range
          <FiChevronDown className="h-5 bg-[#f5f5f5]" />
        </button>

        {/* 🔹 Create Button with Image */}
        <button
          onClick={() => navigate("/booking")} // 👈 navigate to your booking screen
          className="flex items-center text-start justify-around p-1 text-lg bg-black text-white rounded-full hover:bg-gray-900 transition"
        >
          <img
            src={buttonAssets.createServiceIcon}
            alt="Create Icon"
            className="w-12 h-12"
          />
          Create my services
        </button>
      </div>

      {/* Featured Services */}
      <h2 className="text-2xl font-semibold mb-6">Featured Services</h2>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {servicesData.map((service) => (
          <div
            key={service.id}
            className="relative rounded-xl overflow-hidden bg-[#f5f5f5] p-2"
          >
            <div
              className="h-40 bg-cover bg-center relative rounded-xl overflow-hidden"
              style={{ backgroundImage: `url(${service.bgImage})` }}
            >
              {/* 🔹 Title on top-left of bgImage */}
              <h3 className="absolute top-2 left-2 text-xl font-semibold text-white">
                {service.title}
              </h3>

              {/* 🔹 Icon fixed inside bgImage */}
              <img
                src={service.icon}
                alt={service.title}
                className="absolute bottom-[-35px] right-[-35px] w-[160px] h-[160px] p-2 rounded-full"
              />
            </div>

            <div>
              <p className="text-sm text-black mb-4 pt-4">{service.description}</p>

              {/* 🔹 Format row with image */}
              <div className="flex justify-between items-center mb-3 text-sm bg-gradient-to-r from-[#010101] to-[#22AAA1] rounded-xl p-2">
                <div className="flex items-center gap-2">
                  <img
                    src={service.formatIcon}
                    alt="Format Icon"
                    className="w-10 h-10"
                  />
                  <span className="px-2 py-1 text-white rounded">Format</span>
                </div>
                <span className="text-white">{service.format}</span>
              </div>

              <button className="w-full bg-teal-400 text-black py-2 rounded-full font-medium hover:bg-teal-500 transition">
                View Service
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
