import React from "react";

export default function ProfileSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center p-8 mx-8 mt-8 gap-8 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 ">
      <div className="relative">
        <img
          src="/photo.jpg"
          alt="Profile Picture"
          className="w-48 h-48 rounded-full object-cover border-4 border-purple-400 shadow-md hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 rounded-full bg-purple-400 opacity-0 hover:opacity-20 transition-opacity duration-500"></div>
      </div>

      <div className="flex flex-col justify-center text-center md:text-left gap-3 animate-fadeIn">
        <h2 className="font-extrabold text-3xl text-gray-800 tracking-wide hover:text-purple-600 transition-colors duration-300">
          Pushyanth
        </h2>
        <p className="text-gray-600 text-lg italic">
          Full Stack Developer (MERN)
        </p>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-to-r from-green-400 to-green-500 text-white px-6 py-2 rounded-full shadow hover:from-green-500 hover:to-green-600 transition-all duration-500 transform hover:scale-105"
        >
          View Resume
        </a>
      </div>
    </section>
  );
}
