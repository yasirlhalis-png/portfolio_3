import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 text-center p-10 border-t border-slate-800">
      
      <p className="mb-6 text-sm">
        © 2026 Yasir | Data Analyst Portfolio
      </p>

      <div className="flex justify-center gap-8 text-2xl">

        {/* GitHub */}
        <a
          href="https://github.com/yasirlhalis-png"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-indigo-400 transition-all duration-300 hover:-translate-y-1"
        >
          <FaGithub />
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/yasir-yasir-5b6329382/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-indigo-400 transition-all duration-300 hover:-translate-y-1"
        >
          <FaLinkedin />
        </a>

        {/* Gmail */}
        <a
          href="https://mail.google.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-indigo-400 transition-all duration-300 hover:-translate-y-1"
        >
          <FaEnvelope />
        </a>

      </div>
    </footer>
  );
};

export default Footer;
