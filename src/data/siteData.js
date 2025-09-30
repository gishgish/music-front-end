// src/data/siteData.js
export const navLinks = [
  { name: "Creatives", path: "/creatives" },
  { name: "Services", path: "/services" },
  { name: "Dashboard", path: "/dashboard" },
  { name: "Profile", path: "/profile" },
];

export const heroContent = {
  title: "Search Your Sound:",
  subtitle:
    "Find the expertise you are looking for that matches your style",
  placeholder: "Find DJs, Producers, Services, Products",
  imageLeft: "/images/hero-left.png",
  imageRight: "/images/hero-right.png",
};

export const featuredCreatives = [
  {
    name: "Ali Love",
    role: "Vocalist",
    rating: 4.9,
    image: "/images/ali-love.jpg",
  },
  {
    name: "Richy Ahmed",
    role: "DJ Producer (Deep House)",
    rating: 4.9,
    image: "/images/richy-ahmed.jpg",
  },
  {
    name: "LVCA",
    role: "DJ & Producer (Techno)",
    rating: 4.9,
    image: "/images/lvca.jpg",
  },
];

// export const popularServices = [
//   "Consultation",
//   "Track Feedback",
//   "Engineering Help",
//   "Full Track Engineering",
//   "Mixdown",
//   "Social Media",
//   "Production Tuition",
//   "Mentor",
//   "Marketing",
// ];

export const popularServices = [
  {
    title: "Consultation",
    bgImage: "/images/consultation-bg.png",
    icon: "/images/consultationicon.png",
  },
  {
    title: "Track Feedback",
   bgImage: "/images/trackfeedbackimg.png",
    icon: "/images/trackfeedbackicon.png",
  },
  {
    title: "Engineering Help",
   bgImage: "/images/engineeringimg.png",
    icon: "/images/engineeringicon.png",
  },
   {
    title: "Full Track Engineering",
  bgImage: "/images/fulltrackimg.png",
    icon: "/images/fulltrackicon.png",
  },
  {
    title: "Mixdown",
    bgImage: "/images/mixdownimg.png",
    icon: "/images/mixdownicon.png",
  },
  {
    title: "Social Media",
    bgImage: "/images/socialmediaimg.png",
    icon: "/images/socialmediaicon.png",
  },
   {
    title: "Production Tuition",
    bgImage: "/images/productionimg.png",
    icon: "/images/productionicon.png",
  },
  {
    title: "Mentor",
    bgImage: "/images/mentorimg.png",
    icon: "/images/mentoricon.png",
  },
  {
    title: "Marketing",
    bgImage: "/images/marketingimg.png",
    icon: "/images/marketingicon.png",
  },
    {
    title: "View all",
   bgImage: "/images/viewallimg.png",
    icon: "/images/viewallicon.png",
  },
  
];

export const trustItems = [
  { title: "Secure Payments", 
    icon: "/images/icon1.png" 
  },

  { title: "Privacy Protected", 
    icon: "/images/icon2.png"
   },

  { title: "Verified Creatives", 
    icon: "/images/icon3.png" 
  },
];

export const creatives = [
  {
    name: "Ali Love",
    role: "Vocalist",
    rating: 4.9,
    tags: ["DJs", "Music Producers", "Videographers", "Voiceover Artists"],
    image: "/images/creatives/ali-love.png",
    logos: ["/images/creatives/card1icon1.png", "/images/creatives/card1icon2.png"],
    tags: [
      { label: "DJs", image: "/images/creatives/card1.png" },
      { label: "Music Producers", image: "/images/creatives/card2.png" },
      { label: "Videographers", image: "/images/creatives/card3.png" },
      { label: "Voiceover Artists", image: "/images/creatives/card4.png" },
    ],
  },
  {
    name: "Richy Ahmed",
    role: "DJ Producer (Deep House)",
    rating: 4.9,
    tags: ["DJs", "Music Producers", "Videographers", "Voiceover Artists"],
    image: "/images/creatives/richy-ahmed.png",
    logos: ["/images/creatives/card2icon1.png", "/images/creatives/card2icon2.png","/images/creatives/card2icon3.png"],
    cards:["images/creatives/ali-love.png"],
    tags: [
      { label: "DJs", image: "/images/creatives/card1.png" },
      { label: "Music Producers", image: "/images/creatives/card2.png" },
      { label: "Videographers", image: "/images/creatives/card3.png" },
      { label: "Voiceover Artists", image: "/images/creatives/card4.png" },
    ],
  },
  {
    name: "LVCA",
    role: "DJ & Producer (Techno)",
    rating: 4.9,
    tags: ["DJs", "Music Producers", "Videographers", "Voiceover Artists"],
    image: "/images/creatives/lvca.png",
    logos: ["/images/creatives/card3icon1.png", "/images/creatives/card3icon2.png","/images/creatives/card3icon3.png"],
    tags: [
      { label: "DJs", image: "/images/creatives/card1.png" },
      { label: "Music Producers", image: "/images/creatives/card2.png" },
      { label: "Videographers", image: "/images/creatives/card3.png" },
      { label: "Voiceover Artists", image: "/images/creatives/card4.png" },
    ],
  },
  {
    name: "Russ Yallop",
    role: "DJ & Producer (Deep Tech)",
    rating: 4.9,
    tags: ["DJs", "Music Producers", "Videographers", "Voiceover Artists"],
    image: "/images/creatives/russ-yallop.png",
    logos: ["/images/creatives/card4icon1.png", "/images/creatives/card4icon2.png","/images/creatives/card4icon3.png"],
    tags: [
      { label: "DJs", image: "/images/creatives/card1.png" },
      { label: "Music Producers", image: "/images/creatives/card2.png" },
      { label: "Videographers", image: "/images/creatives/card3.png" },
      { label: "Voiceover Artists", image: "/images/creatives/card4.png" },
    ],
  },
  {
    name: "Chris Stussy",
    role: "A&R",
    rating: 4.9,
    tags: ["DJs", "Music Producers", "Videographers", "Voiceover Artists"],
    image: "/images/creatives/chris-stussy.png",
    logos: ["/images/creatives/card5icon1.png", "/images/creatives/card5icon2.png","/images/creatives/card5icon3.png"],
    tags: [
      { label: "DJs", image: "/images/creatives/card1.png" },
      { label: "Music Producers", image: "/images/creatives/card2.png" },
      { label: "Videographers", image: "/images/creatives/card3.png" },
      { label: "Voiceover Artists", image: "/images/creatives/card4.png" },
    ],
  },
  {
    name: "Ozzie Guven",
    role: "DJ Producer (Deep Tech)",
    rating: 4.9,
    tags: ["DJs", "Music Producers", "Videographers", "Voiceover Artists"],
    image: "/images/creatives/ozzie-guven.png",
    logos: ["/images/creatives/card6icon1.png", "/images/creatives/card6icon2.png","/images/creatives/card6icon3.png"],
    tags: [
      { label: "DJs", image: "/images/creatives/card1.png" },
      { label: "Music Producers", image: "/images/creatives/card2.png" },
      { label: "Videographers", image: "/images/creatives/card3.png" },
      { label: "Voiceover Artists", image: "/images/creatives/card4.png" },
    ],
  },
  {
    name: "Oliver Bentley",
    role: "Agent",
    rating: 4.9,
    tags: ["DJs", "Music Producers", "Videographers", "Voiceover Artists"],
    image: "/images/creatives/oliver-bentley.png",
    logos: ["/images/creatives/card7icon1.png", "/images/creatives/card7icon2.png","/images/creatives/card7icon3.png"],
    tags: [
      { label: "DJs", image: "/images/creatives/card1.png" },
      { label: "Music Producers", image: "/images/creatives/card2.png" },
      { label: "Videographers", image: "/images/creatives/card3.png" },
      { label: "Voiceover Artists", image: "/images/creatives/card4.png" },
    ],
  },
  {
    name: "&Me",
    role: "DJ Producer (Afro House)",
    rating: 4.9,
    tags: ["DJs", "Music Producers", "Videographers", "Voiceover Artists"],
    image: "/images/creatives/andme.png",
    logos: ["/images/creatives/card8icon1.png", "/images/creatives/card8icon2.png","/images/creatives/card8icon3.png"],
    tags: [
      { label: "DJs", image: "/images/creatives/card1.png" },
      { label: "Music Producers", image: "/images/creatives/card2.png" },
      { label: "Videographers", image: "/images/creatives/card3.png" },
      { label: "Voiceover Artists", image: "/images/creatives/card4.png" },
    ],
  },
  {
    name: "Bun Xapa",
    role: "DJ Producer (Afro House)",
    rating: 4.9,
    tags: ["DJs", "Music Producers", "Videographers", "Voiceover Artists"],
    image: "/images/creatives/bun-xapa.png",
    logos: ["/images/creatives/card9icon1.png", "/images/creatives/card9icon2.png",],
    tags: [
      { label: "DJs", image: "/images/creatives/card1.png" },
      { label: "Music Producers", image: "/images/creatives/card2.png" },
      { label: "Videographers", image: "/images/creatives/card3.png" },
      { label: "Voiceover Artists", image: "/images/creatives/card4.png" },
    ],
  },
];

export const servicesData = [
  {
    id: 1,
    title: "Consultation",
    description: "A one-to-one chat where you can ask anything you want.",
    bgImage: "/images/consultation-bg.png",
    format: "Live Zoom Session",
    icon: "/images/consultationicon.png",
    formatIcon: "/images/servicesSection/zoomicon.png",
  },
  {
    id: 2,
    title: "Track Feedback",
    description: "Get honest, constructive feedback on your music.",
    bgImage: "/images/consultation-bg.png",
    format: "Live Zoom Session",
    icon: "/images/trackfeedbackicon.png",
        formatIcon: "/images/servicesSection/zoomicon.png",


  },
  {
    id: 3,
    title: "Engineering Help",
    description: "Get your track sounding better from a professional.",
    bgImage: "/images/trackfeedbackimg.png",
    format: "Protools template & follow up call",
    icon: "/images/mixdownicon.png",
    formatIcon: "/images/servicesSection/zoomicon.png",

  },
  {
    id: 4,
    title: "Full Track Engineering",
    description: "Build a track from scratch with a professional.",
    bgImage: "/images/socialmediaimg.png",
    format: "Live Zoom Session",
    icon: "/images/mentoricon.png",
    formatIcon: "/images/servicesSection/zoomicon.png",

  },
  {
    id: 5,
    title: "Mixdown",
    description: "Get your track mixed down.",
    bgImage: "/images/trackfeedbackimg.png",
    format: "Protools template & follow up call",
    icon: "/images/mixdownicon.png",
    formatIcon: "/images/servicesSection/zoomicon.png",

  },
  {
    id: 6,
    title: "Mix & Master",
    description: "Get your track mixed down and mastered.",
    bgImage: "/images/consultation-bg.png",
    format: "Live Zoom Session",
    icon: "/images/trackfeedbackicon.png",
    formatIcon: "/images/servicesSection/zoomicon.png",

  },
  {
    id: 7,
    title: "Production Tuition",
    description: "Get help in any areas of music production that trouble you.",
    bgImage: "/images/consultation-bg.png",
    format: "Live Zoom Session",
    icon: "/images/trackfeedbackicon.png",
    formatIcon: "/images/servicesSection/zoomicon.png",

  },
  {
    id: 8,
    title: "Loop to Track",
    description: "Take your track out of the loop stage with professional help.",
    bgImage: "/images/socialmediaimg.png",
    format: "Live Zoom Session",
    icon: "/images/mentoricon.png",
    formatIcon: "/images/servicesSection/zoomicon.png",

  },
  {
    id: 9,
    title: "DJ Guidance",
    description: "Get advice on the sound you are currently playing.",
    bgImage: "/images/trackfeedbackimg.png",
    format: "Protools template & follow up call",
    icon: "/images/mixdownicon.png",
    formatIcon: "/images/servicesSection/zoomicon.png",

  },

];

export const buttonAssets = {
  createServiceIcon: "/images/servicesSection/createmyserviceimg.png",
};

// siteData.js
// for dashbaord

// siteData.js
export const siteData = {
  dashboard: {
    profile: {
      name: "Russ Yallop",
      rating: 4.9,
      role: "DJ & Producer (Deep Tech)",
      quote: "Mastering the beat, shaping your sound.",
      image: "images/dashboard/profileimg.png", // replace with real image
      socials: [
  { label: "Email", link: "mailto:russ@example.com", icon: "/images/dashboard/email.png" },
  { label: "LinkedIn", link: "https://linkedin.com/in/russyallop", icon: "/images/dashboard/linkedin.png" },
  { label: "Twitter", link: "https://twitter.com/russyallop", icon: "/images/dashboard/twitter.png" },
],
    },

    inquiries: [
      { title: "Track Feedback with DJ Lena", date: "June 14, 4:00 PM" },
      { title: "Track Feedback with DJ Lena", date: "June 14, 4:00 PM" },
      { title: "Track Feedback with DJ Lena", date: "June 14, 4:00 PM" },
    ],

    sessions: [
      { title: "Track Feedback with DJ Lena", date: "June 14, 4:00 PM" },
      { title: "Vocal Arrangement Coaching DJ", date: "June 14, 4:00 PM" },
      { title: "Track Feedback with DJ Lena", date: "June 14, 4:00 PM" },
    ],

    availability: [
      { day: "Mon", slots: ["10:30 AM"] },
      { day: "Tue", slots: ["10:30 AM"] },
      { day: "Wed", slots: ["12:30 AM"] },
      { day: "Thu", slots: ["Mon - Thu"] },
      { day: "Fri", slots: ["10:44 AM"] },
      { day: "Sat", slots: [] },
      { day: "Sun", slots: [] },
    ],

    services: [
      {
        name: "Follow Up on Unanswered Proposal",
        sale: "15%",
        price: "$15",
        duration: "60 min",
        reservations: 112,
      },
      {
        name: "Follow Up on Unanswered Proposal",
        sale: "15%",
        price: "$15",
        duration: "60 min",
        reservations: 112,
      },
      {
        name: "Follow Up on Unanswered Proposal",
        sale: "15%",
        price: "$15",
        duration: "60 min",
        reservations: 112,
      },
      {
        name: "Follow Up on Unanswered Proposal",
        sale: "15%",
        price: "$15",
        duration: "60 min",
        reservations: 112,
      },
    ],

    earnings: [
      {
        label: "Total Earnings",
        value: "$980",
        data: [
          { name: "Jan", value: 200 },
          { name: "Feb", value: 300 },
          { name: "Mar", value: 400 },
          { name: "Apr", value: 350 },
          { name: "May", value: 500 },
        ],
      },
      {
        label: "Total Earnings",
        value: "$980",
        data: [
          { name: "Jan", value: 100 },
          { name: "Feb", value: 200 },
          { name: "Mar", value: 250 },
          { name: "Apr", value: 300 },
          { name: "May", value: 400 },
        ],
      },
      {
        label: "Sessions booked",
        value: "54",
        data: [
          { name: "Jan", value: 5 },
          { name: "Feb", value: 8 },
          { name: "Mar", value: 12 },
          { name: "Apr", value: 10 },
          { name: "May", value: 19 },
        ],
      },
      {
        label: "Sales of digital assets",
        value: "13 downloads",
        data: [
          { name: "Jan", value: 2 },
          { name: "Feb", value: 3 },
          { name: "Mar", value: 5 },
          { name: "Apr", value: 7 },
          { name: "May", value: 8 },
        ],
      },
    ],

    sales: [
      { label: "Vocal Presets", value: "$300" },
      { label: "Mix Feedbacks", value: "$580" },
      { label: "1:1 Mentoring", value: "$540" },
    ],
  },
};

// booking screen
// /data/siteData.js

export const creatorProfile = {
  name: "Russ Yallop",
  rating: 4.9,
  role: "DJ & Producer (Deep Tech)",
  sessionTitle: "1:1 DJ Coaching /60 Minutes",
  bio: "1:1 DJ Coaching",
  avatarUrl: "/images/bookingscreen/profileimg.png", // place image in public/assets or use a URL
};

export const availability = [
  { day: "Monday", status: "Shielded" },
  { day: "Tuesday", status: "Shielded" },
  { day: "Wednesday", status: "Available", time: "2 PM to 8 PM" },
  { day: "Thursday", status: "Shielded" },
  { day: "Friday", status: "Shielded" },
  { day: "Saturday", status: "Shielded" },
  { day: "Sunday", status: "Shielded" },
];

export const durations = [30, 60, 90, 120];

export const defaultNote = "I'd love your feedback on 2 of my recent tracks, and some advice on building transitions in a live set.";

