import React from "react";

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-500 via-pink-400 to-red-400 text-white">
      {/* Profile Image */}
      <img
        src="/insta.png"
        alt="Instagram Logo"
        className="w-32 h-32 rounded-full shadow-lg border-4 border-white hover:scale-110 transition-transform duration-300"
      />

      {/* Button with link */}
      <a
        href="https://www.instagram.com/_amritt_0?igsh=YzdqMDltamFwZjg5"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 px-6 py-3 bg-white text-pink-600 font-semibold rounded-full shadow-md hover:bg-pink-600 hover:text-white transition-all duration-300"
      >
        Click Me 🚀
      </a>
    </div>
  );
};

export default App;
