import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white p-6 flex justify-between items-center shadow-md border-b border-slate-800 sticky top-0 z-50">
      <h1 className="text-2xl font-bold tracking-wider text-indigo-400">Yasir</h1>
      <ul className="flex gap-8 font-medium"> 
        {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
          <li key={item}>
            <Link 
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
              className="hover:text-indigo-400 transition-all duration-300 border-b-2 border-transparent hover:border-indigo-400 pb-1"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;