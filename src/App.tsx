import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { useTheme } from "./context/ThemeContext";

const App = () => {
  const { theme } = useTheme();

const themeClasses: Record<string, string> = {
  theme1: "bg-white text-black font-sans", // light minimalist
  theme2: "bg-gray-950 text-gray-500 font-serif", // improved dark mode
  theme3: "bg-yellow-50 text-purple-800 font-pacifico", // colorful playful
};


  return (
    <div className={`min-h-screen transition-all duration-500 ${themeClasses[theme]}`}>
      <Header />
      <main className="p-4 pt-20 max-w-7xl mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
