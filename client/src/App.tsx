import { Outlet, NavLink, useLocation } from "react-router-dom";
import Footer from "./Footer";
import { FaWhatsapp, FaLinkedinIn, FaBars, FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const isCreativePage = location.pathname === "/creative-web";
  const isBusinessAnalyzePage = location.pathname === "/business-analyze";

  return (
    <>
      {!isCreativePage && !isBusinessAnalyzePage && (
        <nav
          className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-slate-900/90 backdrop-blur-md py-4 shadow-lg" : "bg-transparent py-6"}`}
        >
          <div className="container mx-auto px-6 flex justify-between items-center text-white">
            <NavLink to="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
              <span className="bg-blue-600 text-white w-8 h-8 flex items-center justify-center rounded-lg text-sm shadow-md">CM</span>
              <span className={`font-semibold tracking-tight ${isScrolled ? "text-white" : "text-white"}`}>Christian</span>
            </NavLink>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <NavLink to="/" className={({ isActive }: { isActive: boolean }) => `text-sm font-medium hover:text-blue-400 transition-colors ${isActive ? "text-blue-400" : "text-slate-300"}`}>
                Home
              </NavLink>
              <NavLink to="/portfolio" className={({ isActive }: { isActive: boolean }) => `text-sm font-medium hover:text-blue-400 transition-colors ${isActive ? "text-blue-400" : "text-slate-300"}`}>
                Portfolio
              </NavLink>
              <NavLink to="/followup" className={({ isActive }: { isActive: boolean }) => `text-sm font-medium hover:text-blue-400 transition-colors ${isActive ? "text-blue-400" : "text-slate-300"}`}>
                Follow-up
              </NavLink>
              <NavLink to="/creative-web" className={({ isActive }: { isActive: boolean }) => `text-sm font-medium px-3 py-1 rounded-full bg-red-600/20 text-red-400 border border-red-500/40 hover:bg-red-600 hover:text-white transition-all flex items-center gap-1 font-bold ${isActive ? "bg-red-600 text-white" : ""}`}>
                🎮 Personal X Studio
              </NavLink>
              <NavLink to="/cv" className={({ isActive }: { isActive: boolean }) => `text-sm font-medium hover:text-blue-400 transition-colors ${isActive ? "text-blue-400" : "text-slate-300"}`}>
                CV
              </NavLink>

              <div className="h-4 w-px bg-slate-700 mx-4"></div>

              <div className="flex space-x-4">
                <a href="https://wa.me/6287774273627" target="_blank" className="text-slate-400 hover:text-white transition-colors" rel="noreferrer"><FaWhatsapp size={18} /></a>
                <a href="https://www.linkedin.com/in/christian-maximillian-20ba05207/" target="_blank" className="text-slate-400 hover:text-white transition-colors" rel="noreferrer"><FaLinkedinIn size={18} /></a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </nav>
      )}

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && !isCreativePage && !isBusinessAnalyzePage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-slate-950 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-6 text-center">
              <NavLink to="/" className="text-2xl font-bold text-white py-2 border-b border-slate-800">Home</NavLink>
              <NavLink to="/portfolio" className="text-2xl font-bold text-white py-2 border-b border-slate-800">Portfolio</NavLink>
              <NavLink to="/followup" className="text-2xl font-bold text-white py-2 border-b border-slate-800">Follow-up</NavLink>
              <NavLink to="/creative-web" className="text-2xl font-bold text-red-400 py-2 border-b border-slate-800">🎮 CREATIVE MAX Studio</NavLink>
              <NavLink to="/cv" className="text-2xl font-bold text-white py-2 border-b border-slate-800">CV</NavLink>
              <div className="flex justify-center space-x-8 mt-8">
                <a href="https://wa.me/6287774273627" className="text-white bg-green-600 p-4 rounded-full shadow-lg"><FaWhatsapp size={24} /></a>
                <a href="https://www.linkedin.com/in/christian-maximillian-20ba05207/" className="text-white bg-blue-600 p-4 rounded-full shadow-lg"><FaLinkedinIn size={24} /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-h-screen">
        <Outlet />
      </main>

      {/* Hide footer on Home and Creative Web page */}
      {location.pathname !== '/' && location.pathname !== '/creative-web' && !isBusinessAnalyzePage && <Footer />}
    </>
  );
}
