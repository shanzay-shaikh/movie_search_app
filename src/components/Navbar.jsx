import React from "react";

const Navbar = ({ searchQuery, setSearchQuery, handleSearch }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-center py-3 px-6">
      <div className="flex items-center w-full max-w-[600px] shadow-md">
        <input
          type="text"
          placeholder="Search your movie"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-grow px-4 py-2 rounded-l-md text-white placeholder-gray-300 bg-gray-900 bg-opacity-70 border border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-[0_0_10px_#3b82f6]"
        />
        <button
          onClick={handleSearch}
          className="px-4 py-2 bg-black hover:bg-gray-800 rounded-r-md text-white font-semibold border border-blue-400 shadow-[0_0_10px_#3b82f6] transition-all"
        >
          Search
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
