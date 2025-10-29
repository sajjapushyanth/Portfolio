export default function ProjectSection() {
  return (
    <section className="relative m-6 p-8 bg-gradient-to-br from-blue-50 via-white to-green-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-200 via-transparent to-green-200 opacity-50 animate-gradient-x"></div>

      <div className="relative z-10">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600 mb-4 text-center drop-shadow-sm animate-fadeInDown">
          Projects
        </h2>

        {/* Project 1 */}
        <article className="mb-4 p-6 rounded-xl bg-white/80 shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300 hover:scale-[1.02] animate-fadeInUp">
          <h3 className="text-2xl font-semibold text-blue-700 mb-4 flex items-center gap-2">
            <span>🚀</span> NSP (Network Service Portal)
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Built backend microservices in <span className="font-semibold text-green-700">Node.js</span> using Express.js
            with PostgreSQL. Created responsive front-end dashboards in React.js for real-time network insights.
            Integrated ticketing workflows for seamless outage tracking. Designed optimized SQL queries and implemented
            hybrid storage using both PostgreSQL and MongoDB. Wrote tests using Jest and Mocha to ensure reliability.
            Deployed services using Jenkins CI/CD pipelines and Docker containers, contributing to a 25% performance
            improvement. Participated in Agile sprints, demos, and planning sessions.
          </p>
        </article>

        {/* Project 2 */}
        <article className="p-6 rounded-xl bg-white/80 shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300 hover:scale-[1.02] animate-fadeInUp">
          <h3 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <span>📦</span> Smart Inventory Management System
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Developed a full-stack inventory management system featuring secure authentication and role-based
            authorization. Built RESTful APIs using <span className="font-semibold text-green-700">Node.js</span> (Express.js)
            and <span className="font-semibold text-blue-700">Java Spring Boot</span>. Integrated PostgreSQL via
            performance-tuned SQL and Hibernate JPA. Implemented JWT-based security with Spring Security. Deployed to
            Azure App Service with dynamic environment configuration for production and staging pipelines.
          </p>
        </article>
      </div>
    </section>
  );
}
