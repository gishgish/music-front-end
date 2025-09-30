import React, { useState, useEffect } from "react";
import {
  Mail,
  Instagram,
  Twitter,
  Send,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Link } from "react-router-dom";

const Profile = () => {
  const upcomingBackgrounds = [
    "images/profile/Upcoming Sessions .png",
    "images/profile/Upcoming Sessions 2.png",
    "images/profile/Upcoming Sessions 3.png",
    "images/profile/Upcoming Sessions 4.png",
    "images/profile/Upcoming Sessions 5.png",
  ];

  const upcomingForegrounds = [
    "images/profile/Sessionsbg5.png",
    "images/profile/Sessionsbg2.png",
    "images/profile/Sessionsbg2.png",
    "images/profile/Sessionsbg4.png",
    "images/profile/Sessionsbg5.png",
  ];

  const upcomingDates = [
    "2019 | 07.07",
    "2020 | 08.08",
    "2021 | 09.09",
    "2022 | 10.10",
    "2023 | 11.11",
  ];

  const upcomingTexts = [
    "Engineering Help",
    "Full Track Engineering",
    "Mixdown",
    "Production Tuition",
    "Track Feedback",
  ];

  const recentReleases = [
    {
      src: "images/profile/recent.png",
      title: "Audio Samples",
      description:
        "Short music clips of the artist's latest track or a recent album",
    },
    {
      src: "images/profile/recent2.png",
      title: "Crtly | Tansto",
      description:
        "Short music clips of the artist's latest track or a recent album",
    },
    {
      src: "images/profile/recent3.png",
      title: "Crint",
      description:
        "Short music clips of the artist's latest track or a recent album",
    },
    {
      src: "images/profile/recent4.png",
      title: "Crint",
      description:
        "Short music clips of the artist's latest track or a recent album",
    },
    {
      src: "images/profile/recent5.png",
      title: "Crint",
      description:
        "Short music clips of the artist's latest track or a recent album",
    },
    {
      src: "images/profile/recent6.png",
      title: "Crtly | Tansto",
      description:
        "Short music clips of the artist's latest track or a recent album",
    },
  ];
  const services = [
    {
      title: "Engineering help",
      tag: "DJs",
      desc: "Personalized sessions to develop skills or improve techniques",
      img: "images/profile/servicesicon.png",
      bg: "images/profile/services.png",
    },
    {
      title: "Engineering help",
      tag: "DJs",
      desc: "Personalized sessions to develop skills or improve techniques",
      img: "images/profile/servicesicon.png",
      bg: "images/profile/services.png",
    },
    {
      title: "Full track engineering",
      tag: "Music Production ",
      desc: "Helping artists elevate their sound",
      img: "images/profile/servicesicon.png",
      bg: "images/profile/services.png",
    },
    {
      title: "Mixdown",
      tag: "Track Reviews",
      desc: "Professional feedback on completed tracks",
      img: "images/profile/servicesicon.png",
      bg: "images/profile/services.png",
    },
    {
      title: "Production Tuition",
      tag: " Coaching Session ",
      desc: "1 Hour Coaching Session ",
      img: "images/profile/servicesicon.png",
      bg: "images/profile/services.png",
    },
    {
      title: "Tuition Mentor",
      tag: "Track Review",
      desc: "Track Review",
      img: "images/profile/servicesicon.png",
      bg: "images/profile/services.png",
    },
    {
      title: "1:1 Coaching | $100/1h ",
      tag: "Track Review",
      desc: "Track Review",
      img: "images/profile/servicesicon.png",
      bg: "images/profile/services.png",
    },
    {
      title: "Engineering help",
      tag: "Track Review",
      desc: "Track Review",
      img: "images/profile/servicesicon.png",
      bg: "images/profile/services.png",
    },
  ];

  // Data for the new testimonials section
  const testimonials = [
    {
      img: "images/profile/Testimonials.png",
      name: "Emily Tran",
      tag: "Toronto",
      rating: "4.9",
      text: "I booked a live music set for my wedding through Cre8Connect. The whole process was seamless – and the DJ killed it!",
    },
    {
      img: "images/profile/Testimonials2.png",
      name: "KidSyntax",
      tag: "Music Producer",
      rating: "4.8",
      text: "I sell sample packs and offer DAW tutorials. This platform made it easy to reach paying clients.",
    },
    {
      img: "images/profile/Testimonials3.png",
      name: "Jane Doe",
      tag: "Toronto",
      rating: "5.0",
      text: "Absolutely phenomenal to work with. The attention to detail in the mixdown was incredible. Highly recommended!",
    },
  ];

  const [showMoreUpcoming, setShowMoreUpcoming] = useState(false);
  const [showMoreReleases, setShowMoreReleases] = useState(false);
  const [showMoreAbout, setShowMoreAbout] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showMoreServices, setShowMoreServices] = useState(false);
  const [showMoreTestimonials, setShowMoreTestimonials] = useState(false); // State for new section

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* ===== SECTION 1: PROFILE HEADER ===== */}
      <div className="relative w-full overflow-visible pb-44">
        <div className="w-full h-[300px] bg-gradient-to-r from-[#010101] to-[#22AAA1] relative">
          <div className="absolute md:left-4 md:top-1/2 top-51 -translate-x-[25%] -translate-y-[40%] md:w-[250.38px] md:h-[250.38px] h-[50%] sm:block">
            <img
              src="images/profile/left.png"
              alt="left"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="absolute  md:left-1/2 md:top-5/12 top-28 left-65 -translate-x-[65%] -translate-y-1/2 w-[120%] h-[100%] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] lg:w-[532.53px] lg:h-[532.53px]">
            <img
              src="images/profile/center.png"
              alt="center"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="absolute md:right-[-1%] md:top-1/2 -translate-y-[25%] w-[50%] h-[40%] top-52 right-[-10%] sm:w-[180.38px] sm:h-[180.38px] md:w-[200.38px] md:h-[200.38px] sm:block">
            <img
              src="images/profile/right.png"
              alt="right"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Inner Profile Card */}
        <div className="absolute md:top-[220px] top-[230px] w-[calc(100%-32px)] max-w-[1200px] h-auto min-h-[200px] mx-auto left-4 right-4 bg-[#273d45] rounded-2xl p-4 md:p-6 flex flex-col lg:flex-row shadow-lg z-10">
          {/* Left Content */}
          <div className="flex-1 flex flex-col justify-start mb-4 lg:mb-0">
            <div className="flex items-center mb-4">
              <img
                src="images/profile/profile1.png"
                alt="Profile"
                className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mr-4 rounded-full md:rounded-lg object-cover border-2 border-[#22AAA1]"
              />
              <div>
                <h1 className="text-xl sm:text-2xl md:text-2xl font-bold mb-1 md:mb-2 text-white">
                  Russ Yallop{" "}
                  <span className="text-yellow-400 text-xs sm:text-sm">
                    ★ 4.9
                  </span>
                </h1>
                <p className="text-black rounded-full font-bold h-6 sm:h-8 md:pb-10 pb-5 text-center text-xs sm:text-sm mt-0 sm:-mt-1 border bg-white w-[180px]">
                  DJ & Producer (Deep Tech)
                </p>
              </div>
            </div>
            <p className="text-white text-sm sm:text-base">
              "Mastering the beat, shaping your sound."
            </p>
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-[65%] bg-black rounded-2xl p-3 md:p-4 flex flex-col justify-between text-white lg:ml-4">
            <div className="text-gray-300 text-xs sm:text-sm mb-4 md:mb-0">
              <p className="font-bold">Short Bio</p>
              <p>
                Captivating crowds with his high-energy sets for over a decade.
                From <br />
                intimate club gigs to massive festival stages, his unique blend
                of house and <br />
                techno keeps the dancefloor moving
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-2">
              <a
                href="mailto:RussYallop@forwarddvc.com"
                className="flex items-center justify-start text-xs sm:text-sm border rounded-full px-2 py-2 sm:px-3 sm:py-2 text-center bg-gradient-to-r from-[#010101] to-[#22AAA1] transition-all hover:scale-105"
              >
                <span className="bg-gray-600 rounded-full p-1 mr-2">
                  <Mail className="w-3 h-3 sm:w-4 sm:h-4" color="#2febc5" />
                </span>
                <span className="truncate">RussYallop@forwarddvc.com</span>
              </a>
              <a
                href="https://www.instagram.com/RussYallop"
                className="flex items-center justify-start text-xs sm:text-sm border rounded-full px-2 py-2 sm:px-3 sm:py-2 text-center bg-gradient-to-r from-[#010101] to-[#22AAA1] transition-all hover:scale-105"
              >
                <span className="bg-gray-600 rounded-full p-1 mr-2">
                  <Instagram
                    className="w-3 h-3 sm:w-4 sm:h-4"
                    color="#2febc5"
                  />
                </span>
                <span className="truncate">in/RussYallop</span>
              </a>
              <a
                href="https://twitter.com/RussYallop"
                className="flex items-center justify-start text-xs sm:text-sm border rounded-full px-2 py-2 sm:px-3 sm:py-2 text-center bg-gradient-to-r from-[#010101] to-[#22AAA1] transition-all hover:scale-105 col-span-1 sm:col-span-2 lg:col-span-1"
              >
                <span className="bg-gray-600 rounded-full p-1 mr-2">
                  <Twitter className="w-3 h-3 sm:w-4 sm:h-4" color="#2febc5" />
                </span>
                <span className="truncate">twitter @RussYallop</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== SECTION 2: ABOUT ME & SCHEDULE ===== */}
      <div className="px-0 md:px-0 pb-10 mt-[200px] bg-white md:mt-0">
        <div className="mx-auto p-6 sm:p-8 rounded-2xl font-sans">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">About me</h2>
            <button className="border border-gray-300 rounded-full px-4 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
              Edit
            </button>
          </div>

          {/* Content Wrapper */}
          <div className="border border-gray-300 rounded-xl bg-gray-200 p-6 min-h-[150px]">
            <p className="text-gray-600 mb-2">
              {isMobile && !showMoreAbout
                ? `Hello there! Russ Yallop, a passionate and experienced UI Artist
                    with a knack for crafting immersive and intuitive user interfaces`
                : `Hello there! Russ Yallop, a passionate and experienced UI Artist
                    with a knack for crafting immersive and intuitive user interfaces
                    within the dynamic world of gaming. With 4 years of experience
                    under my belt, I've had the privilege to collaborate on a variety
                    of projects, each presenting unique challenges and opportunities
                    to try new workflows and styles.`}
            </p>

            {/* Mobile Show More Button */}
            {isMobile && (
              <div className="text-center mt-2">
                <button
                  onClick={() => setShowMoreAbout(!showMoreAbout)}
                  className="flex items-center justify-center gap-2 text-black px-4 py-1 rounded-full border"
                >
                  {showMoreAbout ? "Show Less" : "Show More"}
                  {showMoreAbout ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>
            )}

            {/* Schedule Grid */}
            <div className="mt-4 border bg-gray-50 border-gray-300 rounded-xl">
              <div className="grid grid-cols-6 gap-x-2 sm:gap-x-4 ">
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
                <table className="border-collapse border border-dashed border-gray-300 w-full text-center text-sm">
                  <tbody>
                    {Array.from({ length: 6 }).map((_, rowIndex) => (
                      <tr key={rowIndex}>
                        {Array.from({ length: 6 }).map((_, colIndex) => (
                          <td
                            key={colIndex}
                            className="border border-dashed border-gray-300 p-4"
                          ></td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bottom Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2 border border-[#2febc5] bg-green-50 rounded-full px-3 py-1.5 shrink-0">
                <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                  <Send className="w-3.5 h-3.5" color="#2febc5" />
                </div>
                <span className="text-sm font-semibold text-black">
                  Ready for new projects
                </span>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button className="w-1/2 sm:w-auto border border-gray-300 rounded-full px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100">
                  Full schedule
                </button>
                <Link to="/book-session">
                  <button className="w-auto sm:w-auto bg-gray-900 text-white rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-gray-800">
                    Book a Session
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== SECTION 3: UPCOMING SESSIONS ===== */}
      <div className="px-6  md:px-8 pb-10 md:mt-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold  text-gray-800">
            Upcoming Sessions
          </h2>
          <button className="border hidden md:block border-gray-300 rounded-full px-4 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            View Previous Sessions
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 bg-gray-200 rounded-2xl">
          {upcomingBackgrounds.map((bg, index) => {
            if (isMobile && !showMoreUpcoming && index >= 3) return null;
            return (
              <div
                key={index}
                className="relative w-full rounded-xl overflow-hidden"
              >
                <img
                  src={bg}
                  alt={`Background ${index + 1}`}
                  className="w-full h-[300px] object-cover mt-4 md:rounded-4xl rounded-3xl pl-2 pr-2"
                />
                <img
                  src={upcomingForegrounds[index]}
                  alt={`Foreground ${index + 1}`}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-23 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full object-cover"
                />
                <div className="mt-2 p-2 rounded-b-xl text-center">
                  <p className="text-gray-800">{upcomingDates[index]}</p>
                  <p className="text-gray-700 font-bold">
                    {upcomingTexts[index]}
                  </p>
                </div>
              </div>
            );
          })}

          {isMobile && upcomingBackgrounds.length > 3 && (
            <div className="text-center mt-4">
              <button
                onClick={() => setShowMoreUpcoming(!showMoreUpcoming)}
                className="flex items-center justify-center gap-2 text-black  px-4 py-2 mb-5 w-80 ml-3 rounded-full border"
              >
                {showMoreUpcoming ? "Show Less" : "Show More"}
                {showMoreUpcoming ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ===== SECTION 4: RECENT RELEASES ===== */}
      <section className="md:max-w-10xl max-w-[385px] mx-auto px-4 sm:px-6 md:px-8 py-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Recent Releases</h2>
          <button className=" text-black px-4 py-2 hidden md:block rounded-full border">
            View More
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {recentReleases.map((item, index) => {
            if (isMobile && !showMoreReleases && index >= 3) return null;
            return (
              <div key={index} className="flex flex-col items-center">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-2xl mb-2"
                />
                <p className="text-gray-700 text-start font-semibold">
                  {item.title}
                </p>
                <p className="text-gray-500 text-start text-sm mt-1">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {isMobile && recentReleases.length > 3 && (
          <div className="text-center mt-4">
            <button
              onClick={() => setShowMoreReleases(!showMoreReleases)}
              className="flex items-center justify-center gap-2 border w-full text-black px-4 py-2 rounded-full"
            >
              {showMoreReleases ? "Show Less" : "Show More"}
              {showMoreReleases ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        )}
      </section>
      {/* ===== SECTION 5: YOUR SERVICES ===== */}
      <section className="max-w-10xl  mx-auto px-4 sm:px-6 md:px-8 py-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl hidden md:block font-bold text-gray-800">
            Your Services
          </h2>
          {/* Mobile heading */}
          <h2 className="block md:hidden text-2xl font-bold text-gray-800">
            Suggested services for you
          </h2>
          <button className="border rounded-full hidden md:block md px-4 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            View more
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {services.map((service, idx) => {
            // On mobile, show only first 3 cards if showMoreServices is false
            if (isMobile && !showMoreServices && idx >= 3) return null;

            return (
              <div
                key={idx}
                className="rounded-2xl overflow-hidden relative shadow-md flex flex-col justify-between"
                style={{
                  backgroundImage: `url(${service.bg})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Circle image */}
                <div className="flex justify-center mt-4">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mr-49 overflow-hidden">
                    <img
                      src={service.img}
                      alt="icon"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 text-white text-start flex-1">
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                  <span className="text-sm bg-black/70 px-3 py-1 rounded-full inline-block mt-2">
                    {service.tag}
                  </span>
                  <p className="text-sm mt-3">{service.desc}</p>
                </div>

                {/* Button */}
                <div className="p-4">
                  <button className="w-full bg-white text-black py-2 rounded-full font-medium">
                    Make an Offer
                  </button>
                </div>
              </div>
            );
          })}

          {/* Show More button on mobile */}
          {isMobile && services.length > 3 && (
            <div className="col-span-full text-center mt-4">
              <button
                onClick={() => setShowMoreServices(!showMoreServices)}
                className="flex items-center w-full justify-center gap-2 text-black px-4 py-2 rounded-full border mx-auto"
              >
                {showMoreServices ? "Show Less" : "Show More"}
                {showMoreServices ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ===== SECTION 6: TESTIMONIALS (NEWLY ADDED) ===== */}
      <section className=" py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-10xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Testimonials
            </h2>
            <button className="text-sm font-semibold hidden md:block text-gray-800 border border-gray-300 rounded-full px-4 py-2 hover:bg-gray-100 transition">
              View more
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => {
              if (isMobile && !showMoreTestimonials && index >= 2) return null;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm relative"
                >
                  <div className="absolute top-6 right-6 flex items-center space-x-1">
                    <svg
                      className="w-5 h-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-bold text-gray-700">
                      {testimonial.rating}
                    </span>
                  </div>
                  <div className=" inline-block items-center space-x-4 mb-4">
                    <img
                      className="w-16 h-16 bg-gray-200  rounded-full object-cover"
                      src={testimonial.img}
                      alt={testimonial.name}
                    />
                    <div className="inline-flex">
                      <h3 className="text-lg font-bold text-gray-900">
                        {testimonial.name}
                      </h3>
                      <span className="bg-black text-white text-xs ml-2 font-semibold px-2 py-1 rounded-full">
                        {testimonial.tag}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600">{testimonial.text}</p>
                </div>
              );
            })}
          </div>

          {isMobile && testimonials.length > 2 && (
            <div className="text-center mt-6">
              <button
                onClick={() => setShowMoreTestimonials(!showMoreTestimonials)}
                className="flex items-center justify-center w-full gap-2 text-black px-4 py-2 rounded-full border"
              >
                {showMoreTestimonials ? "Show Less" : "Show More"}
                {showMoreTestimonials ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          )}
        </div>
      </section>
      {/* section 7 banner */}
      <section>
        <div className="w-full max-w-[1500px]  mx-auto mb-11 px-4">
          <div className="relative flex flex-col sm:flex-row items-center justify-between h-[150px] px-8 py-6 rounded-3xl overflow-hidden">
            {/* Background Image behind content */}
            <img
              src="images/profile/testbanner.png"
              alt="Offer Banner Background"
              className="absolute inset-0 w-full h-full object-contain z-10"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#010101] to-[#22AAA1] opacity-90"></div>

            {/* Content */}
            <div className="relative z-10 flex-1 text-center sm:text-left">
              <h2 className="text-white text-2xl sm:text-3xl font-bold max-w-lg leading-snug">
                Setup Digital Products
              </h2>
            </div>

            {/* Button */}
            <div className="relative z-10 mt-4 sm:mt-0">
              <button className="bg-white text-gray-900 font-medium px-6 py-2 rounded-full shadow hover:bg-gray-100 transition">
                Setup
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
