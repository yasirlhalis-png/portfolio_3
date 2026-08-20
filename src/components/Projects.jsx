const Projects = () => {
  const projects = [
    { 
      title: "Retail Sales Analysis",
      desc: "Comprehensive retail performance project featuring data cleaning, categorization, and visualization using Google Sheets.",
      link: "https://github.com/yasirlhalis-png/Retail-Sales-Analysis"
    },
    { 
      title: "Dubai Restaurant Sales Analysis",
      desc: "End-to-end restaurant sales analysis project using Google Sheets, featuring data cleaning, pivot table reporting, revenue tracking, and actionable business insights for performance evaluation.",
      link: "https://github.com/yasirlhalis-png/Restaurant-Sales-Analysis"
    },
    { 
      title: "SQL Data Management",
      desc: "Hospital Database Analysis using SQL with 30 real-world queries covering joins, aggregations, subqueries, patient insights, and doctor performance analysis.",
      link: "https://github.com/yasirlhalis-png/SQL-Data-Management"
    },
    { 
      title: "SQL Assignment 3 Practice",
      desc: "SQL practice project featuring SELECT, WHERE, GROUP BY, HAVING, JOINs, aggregate functions, and real-world database queries to strengthen data analysis and database management skills.",
      link: "https://github.com/yasirlhalis-png/sql-assignment-3-practice"
    },
    { 
      title: "Urban Dubai Restaurant Analysis",
      desc: "A data analytics project analyzing a restaurant dataset (rows 301-400) by cleaning data and creating pivot tables/visualizations to derive insights on dish popularity, payment modes, category performance, and customer visitation patterns[cite: 2, 3].",
      link: "https://github.com/yasirlhalis-png/Urban-Dubai-Restaurant-Analysis"
    },
    { 
      title: "Mail Merge Student Certificate Automation",
      desc: "An automation project that uses Microsoft Excel and Microsoft Word Mail Merge to generate personalized certificates for 100 students automatically. The student data was stored in Excel, connected to a Word certificate template, and merged to create individual student certificates.",
      link: "https://github.com/yasirlhalis-png/Mail-Merge-Student-Certificates"
    },
    { 
      title: "HR Data Analytics & Interactive Dashboard",
      desc: "A complete HR Data Analytics project based on an HR dataset. The project involved data cleaning and preprocessing, followed by Pivot Table analysis to identify key HR trends and patterns. An interactive dashboard was then created to visualize important KPIs and insights, along with a final summary of the findings and business recommendations.",
      link: "https://docs.google.com/spreadsheets/d/150y7UFinYxJd2t35JJ3zUXzY7FILZ4D1hc0BQRE-wYw/edit?usp=sharing"
    }
  ];

  return (
    <section className="p-10 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-10 text-slate-900">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <div 
            key={i} 
            // 'group' add kiya hai taaki poora card ek sath animate ho
            className="group relative p-6 border border-gray-200 rounded-2xl hover:border-blue-500 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between bg-white"
          >
            <div>
              {/* Title par transition effect */}
              <h3 className="text-xl font-bold mb-3 text-slate-800 group-hover:text-blue-600 transition-colors duration-300">
                {p.title}
              </h3>
              {/* Description par hover effect */}
              <p className="text-gray-600 mb-6 group-hover:text-slate-900 transition-colors duration-300">
                {p.desc}
              </p>
            </div>
            
            <a 
              href={p.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 text-white text-center py-2 px-4 rounded-lg font-medium hover:bg-blue-700 hover:scale-105 transition-all duration-300 cursor-pointer z-20 shadow-md"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;