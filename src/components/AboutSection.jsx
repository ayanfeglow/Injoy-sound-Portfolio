import React from "react";
import imageOne from "../assets/images/Producers.jpg";
import imageTwo from "../assets/images/Singers.webp";
import imageThree from "../assets/images/Mixing-Engineers.webp";
import imageFour from "../assets/images/Songwriters.webp";
import imageFive from "../assets/images/Mastering-Engineers.webp";
import imageSix from "../assets/images/Session-Musicians.webp";

const categories = [
  {
    name: "Producers",
    image: imageOne,
    desc: "Hire and work with top producers ready to turn your song or idea into a hit.",
  },
  {
    name: "Singers",
    image: imageTwo,
    desc: "Discover hundreds of the industry’s top singers and vocalists for hire in every genre, tone, and vibe.",
  },
  {
    name: "Mixing Engineers",
    image: imageThree,
    desc: "Hire hit-making mixing engineers that will transform your recorded tracks into release-ready songs",
  },
  {
    name: "Songwriters",
    image: imageFour,
    desc: "Connect with hundreds of multi-platinum lyricists and songwriters for hire",
  },
  {
    name: "Mastering Engineers",
    image: imageFive,
    desc: "Award-winning mastering engineers in every price and genre for hire",
  },
  {
    name: "Session Musicians",
    image: imageSix,
    desc: "Custom drum tracks, guitarists, bass players, string arrangers, and countless top instrumentalists to hire",
  },
];

const AboutSection = () => {
  return (
    <div className="bg-white w-full min-h-screen">
      <h2 className="text-center text-[#07171d] font-bold text-3xl py-12">
        Discover Top Music Production Pros
      </h2>

      <div className="w-[76%] m-auto pt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((item, index) => (
          <div
            key={index}
            className="relative h-50 rounded-md overflow-hidden group cursor-pointer"
            style={{
              backgroundImage: `url(${item.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition duration-300"></div>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <h2 className="text-white text-xl font-bold transform group-hover:-translate-y-4 transition duration-300">
                {item.name}
              </h2>

              <p className="text-white text-sm mt-2 opacity-0 group-hover:opacity-100 transition duration-300">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-center mt-12 py-5 font-semibold underline cursor-pointer">
        More categories
      </h3>
    </div>
  );
};

export default AboutSection;
