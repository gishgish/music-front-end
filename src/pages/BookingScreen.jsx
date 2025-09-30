import React, { useState } from "react";
import { IoIosArrowDown, IoIosArrowBack } from "react-icons/io"; // added back arrow
import { MdKeyboardArrowLeft } from "react-icons/md";
import {
  creatorProfile,
  availability,
  durations,
  defaultNote,
} from "../data/siteData";

const BookingScreen = () => {
  const [selectedDuration, setSelectedDuration] = useState(30);
  const [note, setNote] = useState(defaultNote);
  const [offer, setOffer] = useState("");
  const [selectedDay, setSelectedDay] = useState(null);

  const handleDaySelect = (day) => {
    if (day.status !== "Available") return;
    setSelectedDay(day.day === selectedDay ? null : day.day);
  };

  // back button handler
  const handleGoBack = () => {
    if (window.history.length > 1) {
      window.history.back(); // go to previous section/page
    }
  };

  return (
    <div className="sm:p-6 md:p-7 md:max-w-10xl mx-auto font-sans p-[11px]">
      {/* Heading with Back Arrow */}
      <div className="flex items-center gap-5 mb-6 mt-12">
        <button
          onClick={handleGoBack}
          className="font-extrabold text-xl"
        >
          <MdKeyboardArrowLeft className="text-black" />
        </button>
        <h1 className=" sm:text-2xl md:text-3xl font-bold text-black">
          Let’s schedule your session
        </h1>
      </div>

      <p>
        Pick a time that works best for you — Russ's availability is shown in
        real-time. You can leave special instructions to personalise your
        session.
      </p>

      {/* Creator Info */}
      <div className="bg-[#263c44] text-white rounded-lg p-4 sm:p-6 flex flex-col md:flex-row items-center md:items-start gap-6 mt-5">
        <img
          src={creatorProfile.avatarUrl}
          alt={creatorProfile.name}
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover"
        />

        {/* Right side */}
        <div className="flex flex-col md:flex-row gap-6 w-full">
          {/* Left block */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-lg sm:text-xl font-semibold flex flex-col sm:flex-row sm:items-center sm:gap-3">
              {creatorProfile.name}
              <span className="text-white mt-1 sm:mt-0">
                ⭐ {creatorProfile.rating}
              </span>
            </h2>
            <p className="font-semibold text-black bg-[#f5f5f5] w-fit md:px-4 px-12 py-2 rounded-3xl mt-2 md:ml-0 ml-5">
              {creatorProfile.role}
            </p>
            <p className="mt-2 font-medium">{creatorProfile.sessionTitle}</p>
            <p className="mt-2 text-sm">{creatorProfile.bio}</p>
          </div>

          {/* Right block */}
          <div className="bg-black text-white p-4 rounded-lg w-full md:w-[400px] lg:w-[600px]">
            <h3 className="text-base sm:text-lg font-bold">Bio Snippet</h3>
            <p className="text-xs sm:text-sm mt-4 sm:mt-8">
              Russ Yallop is a seasoned DJ & producer known for helping aspiring
              artists refine their sound and develop stage confidence.
            </p>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="mt-8 border-2 sm:border-4 border-[#f5f5f5] rounded-xl overflow-x-auto">
        {/* Top bar */}
        <div className="flex flex-wrap justify-between items-center mb-4 p-3 md:bg-[#f5f5f5] gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <span className="bg-[#f5f5f5] px-3 py-1 rounded-full">Today</span>
            <span className="bg-[#f5f5f5] px-3 py-1 rounded-full flex items-center">
              <IoIosArrowDown className="mr-1" /> July 17
            </span>
            <span className="bg-[#f5f5f5] px-3 py-1 rounded-full flex items-center">
              <span className="w-2 h-2 rounded-full bg-teal-500 mr-2"></span>
              7:10 PM IST
            </span>
            <span className="bg-[#f5f5f5] px-3 py-1 rounded-full flex items-center gap-1">
              Indian Timezone <IoIosArrowDown />
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button className="bg-white px-3 py-1 rounded">&lt;</button>
            <button className="bg-white px-3 py-1 rounded">&gt;</button>
            <button className="bg-white px-3 py-1 rounded flex items-center">
              Month <IoIosArrowDown className="ml-1" />
            </button>
          </div>
        </div>

        {/* Calendar header */}
        <div className="grid grid-cols-7 text-center font-semibold text-xs sm:text-sm mb-2 min-w-[600px]">
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
          <div className="text-gray-400">Sun</div>
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-2 sm:gap-4 text-center min-w-[600px]">
          {availability.map((day, index) => {
            const isAvailable = day.status === "Available";
            const isSelected = day.day === selectedDay;

            return (
              <div
                key={index}
                onClick={() => handleDaySelect(day)}
                className={`h-20 sm:h-32 flex items-center justify-center rounded-lg cursor-pointer relative group text-xs sm:text-sm
                  ${
                    isAvailable
                      ? `bg-gradient-to-br from-green-900 to-teal-700 text-white 
                        ${
                          isSelected
                            ? "ring-2 sm:ring-4 ring-yellow-400"
                            : "hover:opacity-90"
                        }`
                      : "bg-gray-100 text-gray-400"
                  }`}
              >
                {isAvailable ? (
                  <div className="px-2 py-1 sm:px-4 sm:py-2 bg-black text-white text-xs sm:text-sm rounded-lg">
                    To book
                  </div>
                ) : (
                  <div className="bg-gray-200 px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs">
                    Shielded
                  </div>
                )}

                {/* Tooltip */}
                {isAvailable && (
                  <div className="absolute bottom-[-70px] left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition bg-white text-black text-xs sm:text-sm rounded-lg shadow-lg p-2 sm:p-3 w-48 sm:w-64 z-10">
                    <strong>Time</strong>
                    <p>Russ is available from {day.time} this day</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Duration & Offer */}
      <div className="flex flex-col md:flex-row gap-6 sm:gap-8 mt-6">
        {/* Duration Picker */}
        <div className="flex-1 bg-gray-100 rounded-2xl p-4 sm:p-6 space-y-4">
          <h3 className="text-sm sm:text-base font-medium mb-2">
            Select Duration
          </h3>
          <div className="bg-white rounded-xl divide-y">
            {durations.map((duration) => (
              <label
                key={duration}
                className="flex items-center gap-3 cursor-pointer p-3 sm:p-5"
              >
                <input
                  type="radio"
                  name="duration"
                  value={duration}
                  checked={selectedDuration === duration}
                  onChange={() => setSelectedDuration(duration)}
                  className="accent-teal-600 w-4 h-4"
                />
                <span className="text-sm">{duration} min</span>
              </label>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-gray-500">
            Anything specific you want to focus on? Share links to your tracks,
            questions, or goals here
          </p>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 p-3 rounded-lg text-sm"
            placeholder="I’d love your feedback on 2 of my recent tracks..."
          />
        </div>

        {/* Offer Box */}
        <div className="flex-1 bg-gradient-to-br from-black to-teal-700 rounded-2xl p-4 sm:p-6 text-white">
          <h3 className="text-sm sm:text-base font-medium mb-2">
            Make an offer
          </h3>
          <p className="text-xs sm:text-sm mb-3">Send your suggestion here</p>
          <textarea
            value={offer}
            onChange={(e) => setOffer(e.target.value)}
            rows={6}
            className="w-full p-3 rounded-lg text-black placeholder-gray-400 text-sm"
            placeholder="Type here"
          />
        </div>
      </div>

      {/* Confirm Button */}
      <div className="mt-8 sm:mt-10 sm:text-center md:text-start">
        <button className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-900 transition text-sm sm:text-base">
          Confirm & Book Now
        </button>
      </div>
    </div>
  );
};

export default BookingScreen;
