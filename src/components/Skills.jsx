import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaFileExcel, FaPython, FaDatabase, FaTable, FaChartBar } from 'react-icons/fa';
import { SiTailwindcss } from 'react-icons/si';
import { MdCleaningServices } from 'react-icons/md';

const Skills = () => {
  const dataSkills = [
    { name: "Excel", icon: <FaFileExcel className="text-green-600" /> },
    { name: "SQL", icon: <FaDatabase className="text-blue-500" /> },
    { name: "Python", icon: <FaPython className="text-yellow-500" /> },
    { name: "Pandas", icon: <FaTable className="text-blue-700" /> },
    { name: "Dashboard", icon: <FaChartBar className="text-purple-600" /> },
    { name: "Data Cleaning", icon: <MdCleaningServices className="text-orange-500" /> },
  ];

  const webSkills = [
    { name: "HTML5", icon: <FaHtml5 className="text-orange-600" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-blue-600" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-teal-500" /> },
    { name: "Bootstrap", icon: <FaBootstrap className="text-purple-700" /> },
    { name: "React", icon: <FaReact className="text-blue-400" /> },
  ];

  const SkillGroup = ({ title, skills }) => (
    <div className="mb-12">
      <h3 className="text-2xl font-bold mb-8 text-slate-800">{title}</h3>
      <div className="flex justify-center gap-6 flex-wrap">
        {skills.map((skill, index) => (
          <div 
            key={index} 
            className="flex flex-col items-center gap-3 bg-white p-6 shadow-md rounded-xl border border-gray-100 
            transition-all duration-300 transform hover:scale-110 hover:shadow-2xl cursor-pointer hover:border-indigo-300"
          >
            <div className="text-4xl">{skill.icon}</div>
            <span className="font-semibold text-gray-700">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className="py-20 bg-gray-50 text-center">
      <h2 className="text-4xl font-extrabold mb-12 text-slate-900">Technical Skills</h2>
      <SkillGroup title="Data Analytics & AI" skills={dataSkills} />
      <SkillGroup title="Front-End Development" skills={webSkills} />
    </section>
  );
};

export default Skills;