import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight, FaFileAlt, FaGamepad, FaFire } from "react-icons/fa";

export default function HomePage() {
    return (
        <div className="min-h-screen w-full bg-slate-950 flex flex-col items-center justify-center relative overflow-x-hidden py-24">
            {/* Animated Background */}
            <div className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-950 to-slate-950"></div>
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"
            ></motion.div>
            <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 left-10 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"
            ></motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="text-center z-10 px-6 max-w-5xl"
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-block mb-6 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm text-blue-300 text-xs md:text-sm font-semibold tracking-widest uppercase"
                >
                    Professional Portfolio & Creative Lab
                </motion.div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight leading-tight">
                    CHRISTIAN <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
                        MAXIMILLIAN
                    </span>
                </h1>

                <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10 font-light">
                    Senior Full-Stack Engineer crafting scalable digital products, high-performance web systems, and <span className="text-red-400 font-medium">Personal X inspired creative web experiences</span>.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">

                    <Link
                        to="/portfolio"
                        className="group bg-blue-600/90 hover:bg-blue-500 text-white min-w-[180px] px-7 py-4 rounded-full font-bold text-lg shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2 hover:-translate-y-1"
                    >
                        View Projects
                    </Link>
                    <Link
                        to="/cv"
                        className="group bg-white/5 hover:bg-white/10 text-white min-w-[180px] px-7 py-4 rounded-full font-medium text-lg border border-white/10 backdrop-blur-sm transition-all flex items-center justify-center gap-2 hover:-translate-y-1"
                    >
                        <FaFileAlt className="text-slate-400 group-hover:text-white transition-colors" /> Resume / CV
                    </Link>
                </div>

                {/* FEATURED PROJECT SIMULATION CARD (PERSONA 5 THEME) */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="relative max-w-4xl mx-auto text-left"
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>

                    <div className="relative bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
                        <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                            <div className="space-y-3 flex-1">
                                <div className="flex items-center gap-3">
                                    <span className="bg-red-600 text-white text-xs font-black px-3 py-1 uppercase rounded-md tracking-wider flex items-center gap-1 shadow-md">
                                        <FaFire className="text-yellow-300" /> CREATIVE EXPERIENCE
                                    </span>
                                </div>

                                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                                    Phantom X Studio — Personal X Web Experience
                                </h2>

                                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                                    Game developer company website simulation crafted with Personal X visual style (crimson red, comic cutouts, dynamic stats inspector, calling card contact system & Acid-Jazz BGM).
                                </p>

                                <div className="flex flex-wrap gap-2 pt-1">
                                    <span className="bg-slate-800 text-red-300 text-xs px-2.5 py-1 rounded-md border border-red-500/20 font-medium">UI Aesthetic</span>
                                    <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-md border border-slate-700 font-medium">Web Audio API Synthesizer</span>
                                    <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-md border border-slate-700 font-medium">Interactive Design</span>
                                </div>
                            </div>

                            <div className="w-full md:w-auto shrink-0 flex flex-col items-center gap-3">
                                <Link
                                    to="/creative-web"
                                    className="w-full md:w-auto bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white px-8 py-4 rounded-xl font-black text-lg shadow-xl shadow-red-600/30 transition-all flex items-center justify-center gap-3 group"
                                >
                                    <span>ENTER PALACE</span>
                                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Scroll/Footer Element */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="mt-16 text-center"
            >
                <p className="text-slate-600 text-xs tracking-widest uppercase">Building the Future of Web</p>
            </motion.div>
        </div>
    );
}

