import React from "react";
import { creatives } from "../data/siteData";
import CreativeCard from "./CreativeCard";
import { AiOutlineSearch } from "react-icons/ai"; // Search icon
import { FiChevronDown } from "react-icons/fi"; // Dropdown + Back arrow
import { MdKeyboardArrowLeft } from "react-icons/md";
import OfferBanner from "./OfferBanner";
import { Link } from "react-router-dom"; // For navigation
import { HiAdjustmentsHorizontal } from "react-icons/hi2";


export default function FeaturedCreatives() {
  return (
    <section className="md:py-12">
      <div className="container mx-auto md:px-8 px-6 py-12">
        {/* Heading with Back Arrow */}
        <div className="flex items-center justify-center gap-3 mb-8 relative">
          {/* Back Arrow */}
          <Link
            to="/"
            className="absolute left-0 md:flex md:items-center text-gray-700 hover:text-black hidden"
          >
            <MdKeyboardArrowLeft className="md:text-3xl text-xl" />
          </Link>

          {/* Heading */}
          <div className="md:text-center">
            <h1 className="md:text-3xl text-xl font-bold flex  ">
              {/* Back Arrow */}
          <Link
            to="/"
            className="absolute left-0 flex md:items-center text-gray-700 hover:text-black md:hidden"
          >
            <MdKeyboardArrowLeft className="md:text-3xl text-3xl -ml-[20px] md:ml-0" />
          </Link>

              Find the perfect creative for your project
            </h1>
            <p className="text-gray-600 mt-5">
              Browse hundreds of vetted creatives ready to collaborate on your next idea
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-10">
          <div className="flex flex-col gap-4">
            {/* Search Bar */}
            <div className="flex items-center gap-4 md:flex-row flex-col">
              <div className="flex items-center bg-white rounded-full shadow md:px-2 md:py-1  px-[65px] py-1 flex-1">
                <AiOutlineSearch className="text-gray-500 text-xl mr-2" />
                <input
                  type="text"
                  placeholder="Find DJs, Artists, Producers, Photographers"
                  className="flex-1 px-2 py-2 outline-none"
                />
              </div>
              {/* filter icon */}
              <div className="flex md:hidden items-center bg-white rounded-full shadow md:px-2 md:py-1 flex-1 px-[65px] py-1 justify-between">

                <input
                  type="text"
                  placeholder="Filter"
                  className="flex-1 px-2 py-2 outline-none"
                />
                <HiAdjustmentsHorizontal className="text-black text-xl" />
              </div>

              {/* Search Button moved outside */}
              <button className="bg-black text-white md:px-12 md:py-3 rounded-full px-[150px] py-4">
                Search
              </button>
            </div>

            {/* Filters */}
            <div className=" flex-wrap gap-5 justify-between hidden md:flex">
              {[
                "Genre",
                "Brands",
                "Level",
                "Service",
                "Price Range",
                "Availability",
              ].map((filter, idx) => (
                <button
                  key={idx}
                  className="bg-white border rounded-full px-12 py-3 shadow-sm flex justify-between gap-12"
                >
                  {filter}
                  <FiChevronDown className="text-gray-500 text-lg" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Creatives */}
        <h2 className=" md:flex hidden text-2xl font-bold mb-6">Featured Creatives</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {creatives.map((creative, idx) => (
            <CreativeCard key={idx} {...creative} />
          ))}
        </div>
      </div>

      {/* Banner Section */}
      <OfferBanner />


      {/* show more button */}
      <div className="flex md:hidden items-center gap-4 md:flex-row flex-col">



        <button className="bg-white text-black border border-black font-semibold md:px-12 md:py-3 rounded-full px-[130px] py-3 md:mb-0 mb-10 ">
          Show more
        </button>
      </div>
    </section>
  );
}
