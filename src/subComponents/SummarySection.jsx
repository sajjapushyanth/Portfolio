export default function SummarySection() {
  return (
    <section className="relative bg-gradient-to-r from-green-100 via-emerald-100 to-teal-100 m-6 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
      {/* Subtle floating gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-200 via-transparent to-emerald-300 opacity-50 animate-gradient-x"></div>

      <div className="relative z-10">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600 mb-4 drop-shadow-sm animate-fadeInDown">
          Profile Summary
        </h2>

        <p className="text-gray-800 text-lg leading-relaxed animate-fadeInUp">
          Full Stack Developer — <span className="font-semibold text-green-700">MERN Stack</span> — React.js, Node.js —
          PostgreSQL, MongoDB — <span className="font-semibold text-blue-700">2 Years Experience</span> with expertise in
          building secure, scalable, and high-performance applications. Proven track record in system design, REST API
          development, microservices architecture, Agile methodologies, Docker/Kubernetes deployment, and
          cloud-native development. Experienced in Jest/Mocha unit testing and CI/CD pipelines.
        </p>
      </div>

      {/* Decorative glowing border */}
      <div className="absolute inset-0 rounded-2xl border border-transparent bg-gradient-to-r from-green-400 via-blue-400 to-teal-400 opacity-30 blur-md"></div>
    </section>
  );
}
