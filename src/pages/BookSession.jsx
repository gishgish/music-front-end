import {
  StarIcon,
  InformationCircleIcon,
  MusicalNoteIcon,
  MicrophoneIcon,
  ChartBarIcon,
  LinkIcon,
  AdjustmentsHorizontalIcon,
  SpeakerWaveIcon,
  ArrowDownOnSquareIcon,
} from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

const BookSession = () => {
  const iconWrapper =
    "bg-[#273d45] p-2 rounded-full flex items-center justify-center";

  return (
    <div className="min-h-screen font-sans bg-white">
      <main className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <header className="mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold mt-12">Session Summary</h1>
          </div>
          <p className="text-gray-500 mt-2">
            <img src="/images/Booksession/Button.png" alt="" className="inline-block mb-1 sm:mb-0 mr-2" />
            Here's what we discussed and what to do next.
            <br /> This AI-generated summary captures the key insights and
            recommendations from your session with Russ Yallop.
          </p>
        </header>

        {/* Coach Profile Section */}
        <section className="bg-[#273d45] p-5 rounded-2xl mb-12">
          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div className="flex flex-col md:flex-row gap-4">
              <img
                src="/images/Booksession/Session1.png"
                alt="Russ Yallop"
                className="w-16 h-16 rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap md:flex-nowrap">
                  <h2 className="text-xl font-bold text-white">Russ Yallop</h2>
                  <span className="flex items-center text-yellow-400 text-xs font-semibold px-2 py-0.5 rounded-full">
                    <StarIcon className="h-3 w-3 mr-1" /> 4.9
                  </span>
                </div>
                <p className="text-black rounded-2xl text-sm font-bold text-center md:text-left bg-white inline-block mt-2 md:mt-1 px-2 py-1">
                  DJ & Producer (Deep Tech)
                </p>
                <div className="mt-4 md:mt-8 text-white">
                  <span className="block font-semibold text-2xl">
                    1:1 DJ Coaching /60 Minutes
                  </span>
                  <span className="block text-gray-400">1:1 DJ Coaching</span>
                </div>
              </div>
            </div>

            <div className="border-black bg-black rounded-2xl w-full md:w-[750px] p-4 md:p-6 text-white mt-4 md:mt-0">
              <h3 className="font-semibold text-sm mb-1">Bio Snippet</h3>
              <p className="text-sm">
                Russ Yallop is a seasoned DJ & producer known for helping
                aspiring artists refine their sound and develop stage confidence.
              </p>
            </div>
          </div>
        </section>

        {/* Key Takeaways Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-2 text-black">Key Takeaways</h2>
          <p className="text-gray-500 mb-6">
            My assistant listens during your session, captures key feedback, and
            turns it into clear action cards so you can improve your track
            without missing any insights.
          </p>

          <div className="space-y-3 border-gray-200 justify-center bg-gray-200 border-0 rounded-2xl p-2 sm:p-4">
            {[{
                icon: <MusicalNoteIcon className="h-5 w-5 text-[#2febc5]" />,
                text: "Your track has strong melodic structure, but the low end lacks clarity",
              },
              {
                icon: <MicrophoneIcon className="h-5 w-5 text-[#2febc5]" />,
                text: "Vocal sits too forward in the mix — consider rebalancing levels",
              },
              {
                icon: <ChartBarIcon className="h-5 w-5 text-[#2febc5]" />,
                text: "Arrangement is slightly repetitive in the second chorus",
              },
              {
                icon: <LinkIcon className="h-5 w-5 text-[#2febc5]" />,
                text: "Referenced 'Jamie Jones - Planets, Spaceships' as mix inspiration",
              }].map((item, index) => (
                <div
                  key={index}
                  className="text-black bg-white p-4 rounded-xl flex items-center gap-4"
                >
                  <div className={iconWrapper}>{item.icon}</div>
                  <p className="font-medium">{item.text}</p>
                </div>
              ))}
          </div>
        </section>

        {/* Actionable Next Steps Section */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-6 text-center text-black">
            Actionable Next Steps
          </h2>

          <div className="w-full rounded-2xl bg-gradient-to-r from-[#010101] to-[#22AAA1] py-6">
            <div className="max-w-10xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-2 sm:px-4">
              {[{
                  icon: <AdjustmentsHorizontalIcon className="h-6 w-6 text-black" />,
                  text: "Apply sidechain compression to the bass for better groove",
                },
                {
                  icon: <SpeakerWaveIcon className="h-6 w-6 text-black" />,
                  text: "Roll off sub-bass below 30Hz using a gentle EQ shelf",
                },
                {
                  icon: <SpeakerWaveIcon className="h-6 w-6 text-black" />,
                  text: "Roll off sub-bass below 30Hz using a gentle EQ shelf",
                },
                {
                  icon: <SpeakerWaveIcon className="h-6 w-6 text-black" />,
                  text: "Use dynamic reverb on vocals to maintain presence without harshness",
                },
                {
                  icon: <ArrowDownOnSquareIcon className="h-6 w-6 text-black" />,
                  text: "Export stems and prepare a V3 for final review",
                  colSpan: "lg:col-span-2",
                }].map((item, index) => (
                  <div
                    key={index}
                    className={`bg-[#273d45] p-5 rounded-2xl flex items-start gap-4 h-full ${
                      item.colSpan || ""
                    }`}
                  >
                    <div className="bg-[#2febc5] p-2 rounded-full flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <p className="font-medium pt-1 text-white">{item.text}</p>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* Download Button Section */}
        <div className="text-center flex justify-start my-10">
          <button className="bg-black text-white font-semibold py-3 md:px-7 px-[60px] rounded-full">
            Download Full Summary (PDF)
          </button>
        </div>

        {/* Booking CTA Section */}
        <section>
          <div className="md:max-w-[1600px] max-w-10xl mx-auto  sm:px-0">
            <div className="relative flex flex-col sm:flex-row items-center justify-between h-auto sm:h-[150px] px-4 sm:px-12 py-6 rounded-3xl overflow-hidden">
              <img
                src="/images/Booksession/next.png"
                alt="Offer Banner Background"
                className="absolute inset-0 w-full h-full object-contain z-10"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#010101] to-[#22AAA1] opacity-90 z-0"></div>

              <div className="relative z-10 flex-1 text-center sm:text-left mb-4 sm:mb-0">
                <h2 className="text-white md:text-2xl sm:text-3xl font-bold max-w-lg leading-snug">
                  Want deeper feedback or help applying changes? Book a follow-up with Russ
                </h2>
              </div>

              <div className="relative z-10 mt-2 sm:mt-0">
                 <Link to="/session-page">
                  <button className="w-auto sm:w-auto bg-white text-black rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-gray-300">
                     Book a Follow-Up Session
                  </button>
                </Link>
              </div>
              <img
                className="absolute inset-0 w-full h-full ml-[650px]  object-contain z-0"
                src="/images/Booksession/next2.png"
                alt=""
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default BookSession;
