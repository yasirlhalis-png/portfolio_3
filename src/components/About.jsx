const About = () => {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto">
      <h2 className="text-4xl font-extrabold mb-10 text-center text-slate-900">
        About Me
      </h2>

      <div className="space-y-8 text-lg text-slate-700 leading-relaxed">
        {/* Intro */}
        <p>
          I am a passionate{" "}
          <span className="font-bold text-indigo-600">
            Data Analyst & Front-End Developer
          </span>{" "}
          with a strong foundation in building interactive user experiences
          and transforming raw data into actionable business insights.
        </p>

        {/* The Timeline */}
        <div className="border-l-4 border-indigo-500 pl-6 space-y-6">
          {/* Front-End Foundation */}
          <div>
            <h3 className="font-bold text-xl text-slate-900">
              Front-End Foundation
            </h3>
            <p>
              Completed a comprehensive 18-month{" "}
              <strong>Front-End Development</strong> program at Saylani Mass IT
              Training.
            </p>
          </div>

          {/* Python & Networking */}
          <div>
            <h3 className="font-bold text-xl text-slate-900">
              Python & Networking Foundation
            </h3>
            <p>
              Completed a{" "}
              <strong>Python Programming course through JDC</strong> with
              Cisco Networking Academy, building a strong foundation in
              Python programming and problem-solving.
            </p>
          </div>

          {/* Data & Analytics Core */}
          <div>
            <h3 className="font-bold text-xl text-slate-900">
              Data & Analytics Core
            </h3>
            <p>
              Further specialized in{" "}
              <strong>Data Analytics at BanoQabil</strong>, mastering Excel
              (Pivot Tables, Dashboards, Advanced Charts), and SQL for database
              management.
            </p>
          </div>

          {/* Current Specialization */}
          <div>
            <h3 className="font-bold text-xl text-slate-900">
              Current Specialization
            </h3>
            <p>
              Currently pursuing an advanced{" "}
              <strong>Data Analytics program at Al-Khair Institute</strong>,
              focusing on{" "}
              <span className="font-bold text-indigo-600">
                Python, NumPy, Pandas, and Artificial Intelligence
              </span>
              . Expected completion: Late 2026.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;