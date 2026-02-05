import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight, FaFileAlt } from "react-icons/fa";

export default function HomePage() {
    return (
        <div className="min-h-screen w-full bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-950 to-slate-950"></div>
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"
            ></motion.div>
            <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 left-10 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl"
            ></motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="text-center z-10 px-6 max-w-4xl"
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-block mb-6 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm text-blue-300 text-xs md:text-sm font-semibold tracking-widest uppercase"
                >
                    Professional Portfolio
                </motion.div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 tracking-tight leading-tight">
                    CHRISTIAN <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
                        MAXIMILLIAN
                    </span>
                </h1>

                <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12 font-light">
                    Senior Full-Stack Engineer crafting scalable, high-performance digital experiences with <span className="text-slate-200 font-medium">React</span>, <span className="text-slate-200 font-medium">Next.js</span>, and <span className="text-slate-200 font-medium">AI Integration</span>.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link
                        to="/portfolio"
                        className="group bg-blue-600 hover:bg-blue-500 text-white min-w-[200px] px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-3 hover:-translate-y-1"
                    >
                        View Projects <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                        to="/cv"
                        className="group bg-white/5 hover:bg-white/10 text-white min-w-[200px] px-8 py-4 rounded-full font-medium text-lg border border-white/10 backdrop-blur-sm transition-all flex items-center justify-center gap-3 hover:-translate-y-1"
                    >
                        <FaFileAlt className="text-slate-400 group-hover:text-white transition-colors" /> Resume / CV
                    </Link>
                </div>
            </motion.div>

            {/* Scroll/Footer Element */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-0 w-full flex justify-center"
            >
                <p className="text-slate-600 text-xs tracking-widest uppercase">Building the Future of Web</p>
            </motion.div>
        </div>
    );
}
