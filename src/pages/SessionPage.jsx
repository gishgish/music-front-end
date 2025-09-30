import React from "react";
import {
  Mic,
  Video,
  Hand,
  Send,
  Link2,
  ArrowUp,
  MoreHorizontal,
  Image,
  FileMusic,
} from "lucide-react";

const SessionPage = () => {
  const messages = [
    {
      id: 1,
      sender: "You",
      text: "Please share your screen Russ",
      time: "12:32 PM",
    },
    {
      id: 2,
      sender: "Russ",
      text: "Boost kick at 80Hz",
      time: "12:41 PM",
      isSender: true,
    },
    {
      id: 3,
      sender: "Russ",
      text: "www.iconscout.com/icons/mc?styles[]=line",
      time: "12:42 PM",
      isSender: true,
      isLink: true,
    },
    {
      id: 4,
      sender: "Russ",
      text: "Try new vocal reverb chain",
      time: "12:43 PM",
      isSender: true,
    },
    { id: 5, sender: "You", text: "Thanks!", time: "12:52 PM" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-t from-black via-[#104f4b] to-[#104f4b] flex flex-col md:flex-row font-sans">
      {/* Main Content Area */}
      <div className="flex-grow flex flex-col w-full md:w-auto mt-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 text-white flex-shrink-0 gap-2 mt-12">
          <div className="flex flex-wrap items-center gap-2 ml-0 md:ml-2">
            <span className="text-zinc-400 text-sm md:text-base">Duration: 60 mins |</span>
            <h1 className="text-lg md:text-xl font-semibold">
              Track Review & Production Feedback
            </h1>
          </div>
          <button className="bg-black flex items-center gap-1 text-white font-semibold py-2 px-4 rounded-full text-sm md:text-base self-start md:self-auto">
            <Link2 size={18} className="text-[#2febc5]" />
            Share link
          </button>
        </header>

        {/* Video Area */}
        <main className="relative m-2 md:m-4 rounded-lg flex items-center justify-center h-[220px] sm:h-[300px] md:h-[500px] lg:h-[600px]">
          {/* Main Video Placeholder */}
          <div className="w-full md:w-[840px] h-full md:h-[600px] rounded-lg flex mr-0 md:mr-3 items-center justify-center text-zinc-500">
            <img src="/images/Booksession/video.png" alt="Main Video" className="w-full h-full md:w-auto md:h-auto object-cover md:object-contain rounded-lg" />
          </div>

          {/* Picture-in-Picture Video */}
          <div className="absolute bottom-[150px] right-2  sm:right-4 md:bottom-[450px] md:right-[150px] h-14 sm:w-32 sm:h-20 md:w-48 md:h-32 rounded-lg flex items-center justify-center text-zinc-400">
            <img src="/images/Booksession/video1.png" alt="Your Video" className="w-full h-full object-cover rounded-lg" />
          </div>

          {/* Controls Bar */}
          <div className="absolute -bottom-12 md:-bottom-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button className="bg-zinc-800/80 p-2 sm:p-3 rounded-full text-white">
              <Mic size={18} className="sm:size-5" />
            </button>
            <button className="bg-zinc-800/80 p-2 sm:p-3 rounded-full text-white">
              <Video size={18} className="sm:size-5" />
            </button>
            <button className="bg-zinc-800/80 text-xs sm:text-sm font-bold p-2 sm:p-3 rounded-full text-white">
              CC
            </button>
            <button className="bg-zinc-800/80 p-2 sm:p-3 rounded-full text-white">
              <Hand size={18} className="sm:size-5" />
            </button>
            <button className="bg-zinc-800/80 p-2 sm:p-3 rounded-full text-white">
              <ArrowUp size={18} className="sm:size-5" />
            </button>
            <button className="bg-zinc-800/80 p-2 sm:p-3 rounded-full text-white">
              <MoreHorizontal size={18} className="sm:size-5" />
            </button>

            <button className="bg-red-600 text-white font-bold py-2 px-4 sm:py-3 sm:px-6 rounded-full text-sm sm:text-base">
              End Call
            </button>
          </div>
        </main>
      </div>

      {/* Chat Sidebar */}
      <div className="w-full md:w-[360px] bg-black  rounded-t-3xl md:rounded-3xl mt-[50px] md:mt-[100px] md:mr-6 text-zinc-300 flex flex-col p-4 border-l border-none flex-shrink-0">
        <div className="flex justify-between items-center mb-4 md:mb-6">
          <h3 className="text-sm md:text-base font-medium text-white">In call messages</h3>
          <span className="text-xl md:text-2xl text-zinc-500 cursor-pointer">&times;</span>
        </div>

        <div className="flex flex-col  gap-4 md:gap-5 pr-1 md:pr-2 overflow-y-auto max-h-[250px] sm:max-h-[300px] md:max-h-none">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2 md:gap-3 max-w-full ${
                !msg.isSender ? "flex-row-reverse ml-auto" : ""
              }`}
            >
              {/* Avatar */}
              {msg.isSender && (
                <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-b from-[#07211f] via-[#104f4b] to-[#104f4b] flex items-center justify-center font-bold text-white flex-shrink-0 text-xs md:text-sm">
                  R
                </div>
              )}

              {/* Message Content */}
              <div className="p-2 md:p-3 rounded-lg w-auto">
                <div className="flex items-baseline gap-1 md:gap-2 mb-0.5 md:mb-1">
                  <strong className="text-xs md:text-sm font-semibold text-white">
                    {msg.sender}
                  </strong>
                  <span className="text-[10px] md:text-xs text-zinc-500">{msg.time}</span>
                </div>
                {msg.link ? (
                  <a
                    href={msg.text}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs md:text-sm text-blue-400 underline break-words"
                  >
                    {msg.text}
                  </a>
                ) : (
                  <p className="text-xs md:text-sm text-zinc-200 break-words">
                    {msg.text}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 md:mt-4 flex-shrink-0 flex flex-col">
          <div className="flex items-center rounded-full p-1.5 md:p-2">
            <input
              type="text"
              placeholder="Type here"
              className="flex-grow bg-transparent border-none text-white placeholder-zinc-500 px-1.5 md:px-2 text-sm md:text-base focus:outline-none"
            />
            <button className="bg-[#2febc5] rounded-full w-8 h-8 md:w-9 md:h-9 flex items-center justify-center cursor-pointer hover:bg-[#008f72] transition-colors">
              <Send className="fill-black text-black" size={16} />
            </button>
          </div>

          {/* Icons Below Input */}
          <div className="flex gap-2  md:gap-3 mt-3 justify-start px-1.5 md:px-2">
            <button className="text-zinc-400 p-1.5 md:p-2 hover:text-white"><Link2 size={18} className="md:size-5" /></button>
            <button className="text-zinc-400 p-1.5 md:p-2 hover:text-white"><Image size={18} className="md:size-5" /></button>
            <button className="text-zinc-400 p-1.5 md:p-2 hover:text-white"><FileMusic size={18} className="md:size-5" /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionPage;
