import React from "react";
import heroImg from "../assets/hero-sec.jpg";

const categories = ["All", "Action", "Comedy", "Adventure", "Other"];

const Hero = ({ searchQuery, setSearchQuery, handleSearch }) => {
  const handleCategoryClick = (category) => {
    if (category === "All") {
      setSearchQuery("");
    } else {
      setSearchQuery(category);
    }
    handleSearch();
  };

  return (
    <div className="w-screen h-screen relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Heading content on top-left with blur and color split */}
      <div className="absolute top-1/4 left-10 z-10 max-w-xl bg-black bg-opacity-40 backdrop-blur-md p-6 rounded-lg">
        <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
          <span className="text-blue-400">Explore Top </span>
          <span className="text-white">Movies </span>
        </h1>
        <p className="text-lg mb-6 text-white drop-shadow-md">
          Discover trending hits, new releases, and your favorite genres in one place.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition">
          Start Browsing
        </button>
      </div>

      {/* Category Buttons fixed at bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 py-2 flex justify-between px-8 z-20">
        {categories.map((category) => {
          const isActive =
            searchQuery === category || (category === "All" && searchQuery === "");
          return (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`
                flex-grow mx-2 px-0 py-0 rounded-md font-semibold whitespace-nowrap
                bg-black border-2 text-white
                transition-all duration-300 ease-in-out
                ${isActive ? "border-blue-500 text-blue-400" : "border-blue-700"}
                hover:border-blue-400 hover:text-blue-400
                focus:outline-none focus:ring-2 focus:ring-blue-500
                text-center
              `}
              style={{
                boxShadow: isActive
                  ? "0 0 12px 3px rgba(59, 130, 246, 0.8)"
                  : "0 0 8px 1px rgba(59, 130, 246, 0.5)",
              }}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Hero;
