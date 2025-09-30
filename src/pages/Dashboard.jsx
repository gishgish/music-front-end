// Dashboard.jsx
import React from "react";
import { siteData } from "../data/siteData";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Calendar, FileText, DollarSign } from "lucide-react";
import { IoIosArrowForward } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa";

const Dashboard = () => {
    const { profile, inquiries, sessions, availability, services, earnings, sales } = siteData.dashboard;

    return (
        <div className="p-7 space-y-8 bg-white min-h-screen">
            {/* Title + Welcome + Buttons */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-[100px]">
                <div>
                    <h1 className="text-3xl font-bold">My Dashboard</h1>
                    <p className="text-black">
                        Welcome back, {profile.name}! Ready to create something new today?
                    </p>
                </div>

                {/* Buttons */}
                <div className="flex space-x-3 mt-4 md:mt-0 md:bg-[#f5f5f5] p-1 rounded-xl">
                    <button className="px-4 py-2 bg-[#f5f5f5] text-black  md:border-none border-rounded rounded-xl">
                        As a Client
                    </button>
                    <button className="px-4 py-2  bg-black text-white rounded-lg shadow">
                        As a Creative
                    </button>
                </div>
            </div>


            {/* Profile Banner */}
            <div
                className="rounded-2xl shadow-md p-6 md:flex md:flex-row flex-col justify-between items-center bg-cover bg-center  bg-[#263c44]"
                style={{ backgroundImage: "url('/images/banner-bg.jpg')" }} // <-- your background image path
            >
                {/* Left Side: Image + Info */}
                <div className="flex space-x-7 items-center">
                    <img
                        src={profile.image}
                        alt={profile.name}
                        className="w-20 h-20 rounded-full object-cover self-start"
                    />
                    <div>
                        <div className=" flex md:flex-row flex-col">
                            <h2 className="text-white text-xl font-semibold ">
                                {profile.name} ⭐ {profile.rating}
                            </h2>
                            <img src='/images/dashboard/bannericon.png' alt="icon" className="ml-[180px] w-[60px] h-[60px] md:flex hidden" />
                        </div>

                        <p className="text-black md:max-w-[230px] max-w-[300px] bg-white rounded-3xl md:p-2 p-1 font-semibold">
                            {profile.role}
                        </p>
                        <p className="mt-2 text-white italic">“{profile.quote}”</p>
                    </div>
                </div>

                {/* Right Side: Social Icons */}
                <div className="bg-black rounded-xl p-2">
                    <div className="text-white">
                        <h2>Short Bio</h2>
                        <p className="flex flex-wrap">Captivating crowds with his high-energy sets forover a decade. From  <br />  intimate club gigs to massive festival stages, his unique blend of house and  <br />  techno keeps the dancefloor moving</p>
                    </div>
                    <div className=" md:flex hidden space-x-12 bg-black p-12 rounded-xl">
                        {profile.socials.map((s, i) => (
                            <a
                                key={i}
                                href={s.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:scale-110 transition"
                            >
                                <img
                                    src={s.icon} // <-- icon image path
                                    alt={s.label}
                                    className="w-[200px] h-12"
                                />
                            </a>
                        ))}
                    </div>

                </div>
            </div>



            {/* Inquiries + Sessions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Latest Inquiries */}
                <div className="rounded-2xl">
                    <div className="flex gap-12 md:gap-5 mb-4">
                        <h3 className="text-lg font-semibold">Latest Inquiries</h3>
                        <button className="text-lg border px-3 py-1 rounded-3xl flex flex-row justify-center items-center md:gap-4 gap-5">
                            View more <IoIosArrowForward />
                        </button>
                    </div>

                    <div className="bg-[#f5f5f5] p-3 rounded-xl">
                        {inquiries.map((inq, idx) => (
                            <div
                                key={idx}
                                className="border rounded-lg p-3 mb-2 flex justify-between items-center bg-white"
                            >
                                {/* Left Side: text + Notes */}
                                <div>
                                    <p className="font-medium">{inq.title}</p>
                                    <p className="text-xs text-gray-500">{inq.date}</p>
                                    <button className="mt-2 px-2 py-1 text-xs border bg-black text-white rounded-xl flex flex-row items-center gap-2">
                                        Notes <FaArrowRight />
                                    </button>
                                </div>

                                {/* Right Side: your two image icons */}
                                <div className="flex space-x-3">
                                    <button className="p-2 rounded-full hover:bg-gray-100">
                                        <img
                                            src="/images/dashboard/Switch.png"  // 🔹 replace with your icon1 path
                                            alt="icon1"
                                            className="w-5 h-5"
                                        />
                                    </button>
                                    <button className="p-2 rounded-full hover:bg-gray-100">
                                        <img
                                            src="/images/dashboard/notificationicon.png"  // 🔹 replace with your icon2 path
                                            alt="icon2"
                                            className="w-5 h-5"
                                        />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>


                {/* Past Sessions */}
                <div className="rounded-2xl md:px-0 px-2">
                    <div className="flex gap-5 mb-4">
                        <h3 className="text-lg font-semibold">Past Sessions</h3>
                        <button className="md:text-lg text-md border md:px-3 p-1 py-1 rounded-3xl flex flex-row justify-center items-center md:gap-4 gap-3">
                            View Summary PDF <IoIosArrowForward />
                        </button>
                    </div>

                    <div className=" md:p-3 p-0 rounded-xl">
                        {inquiries.map((inq, idx) => (
                            <div
                                key={idx}
                                className="border rounded-lg p-3 mb-2 flex justify-between items-center bg-[#f5f5f5]"
                            >
                                {/* Left Side: text + Notes */}
                                <div>
                                    <p className="font-medium">{inq.title}</p>
                                    <p className="text-xs text-gray-500">{inq.date}</p>

                                </div>

                                {/* Right Side: your two image icons */}
                                <div className="flex space-x-3">
                                    <button className="p-2 rounded-full hover:bg-gray-100">
                                        <img
                                            src="/images/dashboard/Switch.png"  // 🔹 replace with your icon1 path
                                            alt="icon1"
                                            className="w-5 h-5"
                                        />
                                    </button>
                                    <button className="p-2 rounded-full hover:bg-gray-100">
                                        <img
                                            src="/images/dashboard/notificationicon.png"  // 🔹 replace with your icon2 path
                                            alt="icon2"
                                            className="w-5 h-5"
                                        />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Availability Calendar */}
            <div className="">

                <div className="flex flex-row text-center justify-between">
                    <h3 className="md:text-lg text-md font-semibold mb-4">Availability Calendar</h3>
                    <div className="md:flex-row flex-col justify-evenly  font-semibold md:ml-0 ml-[100px]">
                        <button className=' border border-black rounded-3xl p-2 mx-1'>Full Schedule</button>
                        <button className=" border border-black rounded-3xl p-2 bg-black text-white md:mt-2 mt-4">Add a Session</button>
                    </div>

                </div>
                {/* Schedule Grid */}
                <div className="mt-4 border-[10px] border-[#f5f5f5] bg-white rounded-xl ">
                    <div className="grid grid-cols-6 gap-x-2 sm:gap-x-4   ">
                        {["Mon", "Tues", "Wed", "Thu", "Fri", "Sat"].map(
                            (day, index) => (
                                <div key={day} className="text-center">
                                    <p className="text-gray-500 font-medium text-sm">{day}</p>
                                    <p className="text-gray-800 font-semibold mt-1">
                                        {String(index + 2).padStart(2, "0")}
                                    </p>
                                </div>
                            )
                        )}
                    </div>
                    <div className="overflow-auto mb-4 ml-4 mr-4">
                        <table className="border-collapse border border-dashed border-[#f5f5f5] w-full text-center text-sm">
                            <tbody>
                                {Array.from({ length: 6 }).map((_, rowIndex) => (
                                    <tr key={rowIndex}>
                                        {Array.from({ length: 6 }).map((_, colIndex) => (
                                            <td
                                                key={colIndex}
                                                className="border border-dashed border-[#f5f5f5] p-4"
                                            ></td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Services */}
                <div className="lg:col-span-2 rounded-xl md:p-0 p-0">
  {/* Header row */}
  <div className="flex flex-col sm:flex-row justify-between sm:items-center">
    <h3 className="text-lg font-semibold mb-4 sm:mb-0">Services</h3>
    <div className="flex flex-row gap-3">
      <img src="/images/dashboard/add.png" alt="Add" className="w-8 h-8 sm:w-9 sm:h-9" />
      <img src="/images/dashboard/editicon.png" alt="Edit" className="w-9 h-9 sm:w-10 sm:h-10" />
    </div>
  </div>

  {/* Table wrapper with scroll on small screens */}
  <div className="md:p-5 p-2 bg-[#f5f5f5] rounded-xl overflow-x-auto">
    <table className="w-full min-w-[600px] text-sm">
      <thead>
        <tr className="text-left text-gray-500">
          <th className="py-2">NAME</th>
          <th className="py-2">SALE</th>
          <th className="py-2">PRICE</th>
          <th className="py-2">DURATION</th>
          <th className="py-2">RESERVATIONS</th>
          <th className="py-2">ACTION</th>
        </tr>
      </thead>

      <tbody>
        {services.map((s, i) => (
          <tr
            key={i}
            className="bg-white rounded-xl my-2 border-b last:border-b-0"
          >
            <td className="py-3 px-2">{s.name}</td>
            <td className="py-3 px-2">{s.sale}</td>
            <td className="py-3 px-2">{s.price}</td>
            <td className="py-3 px-2">{s.duration}</td>
            <td className="py-3 px-2">{s.reservations}</td>

            {/* Action buttons */}
            <td className="py-3 px-2">
              <div className="flex gap-3">
                <button className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center hover:bg-[#f5f5f5]">
                  <img
                    src="/images/dashboard/deleteicon.png"
                    alt="Delete"
                    className="w-6 h-6 sm:w-8 sm:h-8"
                  />
                </button>
                <button className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center hover:bg-[#f5f5f5]">
                  <img
                    src="/images/dashboard/editicon.png"
                    alt="Edit"
                    className="w-6 h-6 sm:w-8 sm:h-8"
                  />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>


                {/* Rate Management */}
               <div
  className="text-white rounded-2xl p-6 flex flex-col justify-between bg-no-repeat"
  style={{
    backgroundImage: `url('/images/dashboard/backgroundimage.png')`,
    backgroundPosition: "right bottom",
    backgroundRepeat: "no-repeat",
    
  }}
>
  <div>
    <h3 className="text-lg font-semibold">Rate Management</h3>
    <p className="text-sm text-gray-300 mt-2 md:font-normal font-bold">
      Adjust your session rates and package offers anytime
    </p>
  </div>

  <button className="mt-6 bg-black text-white px-6 py-2 rounded-full font-medium w-20">
    Edit
  </button>
</div>

            </div>

            {/* Earnings Analytics */}
            <div className="p-1">
                <div className="flex justify-between text-center">
                     <h3 className="text-lg font-semibold mb-4">Earnings Analytics</h3>
                     <button className="border border-black rounded-3xl pl-5 pr-5 text-center text-sm">View more</button>
                </div>
               
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-gradient-to-r from-[#010101] to-[#22AAA1] p-4 rounded-xl mt-3">
                  <div>
                    <img src="/images/dashboard/earningscard.png" alt="" />
                  </div>
                  <div>
                    <img src="/images/dashboard/totalearningcard.png" alt="" />
                  </div>
                  <div>
                    <img src="/images/dashboard/sessioncard.png" alt="" />
                  </div>
                  <div>
                    <img src="/images/dashboard/salescard.png" alt="" />
                  </div>
                      
                </div>
            </div>

            {/* Digital Sales */}
            <div className="p-1">
                <h3 className="text-lg font-semibold mb-4">Digital Sales</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gradient-to-l from-[#010101] to-[#22AAA1] p-3 rounded-xl ">
                   <div>
                    <img src="/images/dashboard/vocalcard.png" alt="" />
                   </div>
                   <div>
                    <img src="/images/dashboard/feedbackcard.png" alt="" />
                   </div>
                   <div>
                    <img src="/images/dashboard/mentoringcard.png" alt="" />
                   </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
