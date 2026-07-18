import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-white mt-16 border-t-2 border-t-blue-600">
      <div className="max-w-6xl mx-auto py-10 px-4 text-center space-y-6">
        
        {/* Branding */}
        <h1 className="text-3xl font-extrabold tracking-wide text-blue-500">
           MovieFlix
        </h1>

        
        {/* Tagline */}
        <p className="text-gray-400 text-sm">
          Made with ❤️ for movie lovers. Explore. Watch. Repeat.
        </p>

        {/* Copyright */}
        <p className="text-gray-500 text-xs">
          © {new Date().getFullYear()} MovieFlix. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
