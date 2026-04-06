import { useEffect, useState } from "react";

const WantToWorkSection = () => {
  const [currentText, setCurrentText] = useState(0);

  const textCarousel = [
    "Producers",
    "Singers",
    "The best Songwriters",
    "Mixing Engineers",
    "Mastering Engineers",
    "Session Musicians",
  ];
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % textCarousel.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [currentText]);

  return (
    <div className=" w-full flex justify-center items-center py-24 bg-[#fafafa] border border-b border-t border-gray-200">
      <div className=" text-center space-y-4">
        <div className="space-y-2">
          <h1 className="text-5xl font-semibold">Want to work with</h1>
          <h1 className="text-5xl font-semibold transition duration-500 text-[#07171d]">
            {textCarousel[currentText]}.
          </h1>
        </div>
        <p className="text-lg">Now you can, Through <span className="font-bold">InJoySound</span></p>
      </div>
    </div>
  );
};

export default WantToWorkSection;
