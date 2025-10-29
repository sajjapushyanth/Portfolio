import React from "react";

export default function Contact() {
  return (
    <section className="m-6 p-8 bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1">
      <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600 text-center mb-6">
        Contact
      </h1>

      <div className="flex flex-col items-start gap-4 text-gray-800 text-lg leading-relaxed">
        <p>
          <span className="font-semibold text-teal-600">Mobile:</span>{" "}
          6302833281
        </p>
        <p>
          <span className="font-semibold text-teal-600">Email:</span>{" "}
          <a
            href="mailto:sajjapushyanth02@gmail.com"
            className="text-blue-600 hover:underline hover:text-blue-800 transition-colors duration-300"
          >
            sajjapushyanth02@gmail.com
          </a>
        </p>
        <p>
          <span className="font-semibold text-teal-600">LinkedIn:</span>{" "}
          <a
            href="https://www.linkedin.com/in/pushyanth-sajja-a8576619b/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 underline transition-colors duration-300"
          >
            linkedin.com/in/pushyanth-sajja-a8576619b
          </a>
        </p>
      </div>

      <div className="flex justify-center mt-8">
        <a
          href="mailto:sajjapushyanth02@gmail.com"
          className="bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold px-6 py-3 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-500"
        >
          Send Me an Email
        </a>
      </div>
    </section>
  );
}
