import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const Header = () => {
  const { theme, setTheme } = useTheme();

  return (
    <header className="fixed top-0 w-full bg-white dark:bg-gray-800 shadow z-50 p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">🌀 Theme App</h1>
      <div className="flex gap-4 items-center">
        <select value={theme} onChange={(e) => setTheme(e.target.value as any)} className="p-1 border rounded">
          <option value="theme1">Theme 1</option>
          <option value="theme2">Theme 2</option>
          <option value="theme3">Theme 3</option>
        </select>
        <nav className="space-x-4">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
