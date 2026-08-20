import React from 'react';

const Contact = () => {
  return (
    <section className="py-20 px-6 bg-slate-400 flex flex-col items-center justify-center">
      {/* Heading */}
      <h2 className="text-4xl font-extrabold mb-6 text-gray-900 transition-transform duration-300 hover:scale-110 cursor-default">
        Contact Me
      </h2>
      
      {/* Paragraph */}
      <p className="text-gray-800 text-lg mb-8 transition-colors duration-300 hover:text-black">
        Let's connect! Click an email to copy it to your clipboard:
      </p>

      {/* Email Links Container */}
      <div className="flex flex-col gap-4">
        <EmailLink email="yasirlhalis@gmail.com" />
        <EmailLink email="yn240522@gmail.com" />
      </div>
    </section>
  );
};

// Email Component with Copy-to-Clipboard logic
const EmailLink = ({ email }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    alert(`Email copied: ${email}`);
  };

  return (
    <button 
      onClick={copyToClipboard}
      className="text-indigo-900 bg-white/30 text-xl md:text-2xl font-bold px-8 py-4 rounded-full 
      border border-indigo-900/20 transition-all duration-300 
      hover:text-white hover:bg-indigo-700 hover:scale-105 hover:shadow-lg cursor-pointer"
    >
      {email}
    </button>
  );
};

export default Contact;