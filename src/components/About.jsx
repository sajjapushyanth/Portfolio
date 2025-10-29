import React from "react";

export default function About() {
  return (
    <section className="m-8 p-8 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1">
      <h1 className="text-4xl font-extrabold text-center text-blue-700 mb-6 tracking-wide">
        About
      </h1>

      <div className="flex flex-col md:flex-row items-start justify-between gap-8 text-gray-800">
        {/* Left Column – Basic Info */}
        <div className="flex-1 bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-lg transition-all">
          <h2 className="text-2xl font-semibold mb-3 text-purple-700">
            Name: <span className="text-gray-900">Pushyanth</span>
          </h2>
          <p className="leading-relaxed mb-3">
            I’m a <span className="font-semibold text-blue-600">Full Stack Developer</span> with 2 years of experience
            building modern, scalable applications. My primary front-end technology is
            <span className="font-semibold text-purple-600"> React.js</span>, and I specialize in
            <span className="font-semibold text-green-600"> Node.js</span> for backend development.
          </p>
          <p className="mb-3">
            <span className="font-medium text-gray-700">Mobile:</span> +91 6302833281
          </p>
          <p>
            <span className="font-medium text-gray-700">Email:</span>{" "}
            <a
              href="mailto:sajjapushyanth02@gmail.com"
              className="text-blue-700 underline hover:text-blue-900 transition-colors"
            >
              sajjapushyanth02@gmail.com
            </a>
          </p>
        </div>

        {/* Right Column – Links */}
        <div className="flex-1 flex flex-col justify-center items-start bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-lg transition-all">
          <h3 className="text-xl font-semibold mb-2 text-blue-700">Connect with me</h3>
          <a
            href="https://www.linkedin.com/in/pushyanth-sajja-a8576619b/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-800 font-medium underline hover:text-purple-700 transition-colors"
          >
            LinkedIn Profile
          </a>
        </div>
      </div>
    </section>
  );
}
