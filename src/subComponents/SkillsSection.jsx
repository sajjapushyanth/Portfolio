export default function Skills() {
  const skills = [
    {
      title: "Languages",
      desc: "JavaScript, TypeScript, SQL",
      icons: [
        "devicon-javascript-plain colored",
        "devicon-typescript-plain colored",
        "devicon-mysql-plain colored",
      ],
    },
    {
      title: "Frontend",
      desc: "React.js, HTML, Tailwind CSS, CSS",
      icons: [
        "devicon-react-original colored",
        "devicon-html5-plain colored",
        "devicon-tailwindcss-original colored",
        "devicon-css3-plain colored",
      ],
    },
    {
      title: "Backend",
      desc: "Node.js, Express.js, REST APIs, Microservices",
      icons: [
        "devicon-nodejs-plain colored",
        "devicon-express-original",
      ],
    },
    {
      title: "Database",
      desc: "PostgreSQL, MongoDB",
      icons: [
        "devicon-postgresql-plain colored",
        "devicon-mongodb-plain colored",
      ],
    },
    {
      title: "Tools",
      desc: "VS Code, Git, Postman, Agile, Scrum",
      icons: [
        "devicon-vscode-plain colored",
        "devicon-git-plain colored",
        "devicon-postman-plain colored",
      ],
    },
  ];

  return (
    <section className="bg-gradient-to-br from-white to-blue-50 shadow-lg rounded-3xl p-10 mt-4 transition-all duration-500 hover:shadow-2xl font-semibold">
      <h2 className="text-4xl font-bold text-center text-blue-700 mb-4 tracking-wide">
        Skills & Expertise
      </h2>

      <div className="grid md:grid-cols-2 gap-10">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-blue-600 mb-2 flex items-center gap-2">
              {skill.title}
              <span className="text-gray-400 text-sm">▸</span>
            </h3>
            <p className="text-gray-700 mb-4">{skill.desc}</p>
            <div className="flex gap-5 text-5xl flex-wrap">
              {skill.icons.map((icon, i) => (
                <i
                  key={i}
                  className={`${icon} hover:scale-110 transition-transform duration-200 hover:rotate-3`}
                ></i>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
