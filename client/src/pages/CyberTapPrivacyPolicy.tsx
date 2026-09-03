import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  FaShieldAlt, 
  FaGamepad, 
  FaUserSecret, 
  FaLock, 
  FaChild, 
  FaEnvelope, 
  FaArrowLeft,
  FaCheckCircle,
  FaWhatsapp,
  FaLinkedinIn
} from "react-icons/fa";

export default function CyberTapPrivacyPolicy() {
  const lastUpdated = "September 3, 2026";

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-200 relative overflow-x-hidden pt-28 pb-20">
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-cyan-600/15 via-blue-600/10 to-transparent blur-3xl pointer-events-none -z-10" />
      <motion.div
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 right-10 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        {/* Navigation back */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors bg-slate-900/60 px-4 py-2 rounded-full border border-slate-800 backdrop-blur-md"
          >
            <FaArrowLeft className="text-xs" /> Back to Home
          </Link>
        </motion.div>

        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-4">
            <FaGamepad className="text-cyan-400" /> Game Privacy Standard
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Privacy Policy for <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">CyberTap</span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto font-light">
            Simple, transparent, and user-first privacy policy. CyberTap is built purely for casual entertainment with zero data collection.
          </p>

          <p className="text-xs text-slate-500 mt-4">
            Last Updated: <span className="text-slate-300 font-medium">{lastUpdated}</span>
          </p>
        </motion.div>

        {/* At a Glance Callout Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14"
        >
          <div className="bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all rounded-2xl p-5 backdrop-blur-md flex items-start gap-4">
            <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 shrink-0">
              <FaUserSecret size={22} />
            </div>
            <div>
              <h3 className="text-white font-bold text-base mb-1">Zero Data Collected</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                We do not track, collect, or transmit any personal information, accounts, or device identifiers.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 transition-all rounded-2xl p-5 backdrop-blur-md flex items-start gap-4">
            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 shrink-0">
              <FaGamepad size={22} />
            </div>
            <div>
              <h3 className="text-white font-bold text-base mb-1">100% For Enjoyment</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                CyberTap is a casual arcade game designed purely for fun and entertainment for all users.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition-all rounded-2xl p-5 backdrop-blur-md flex items-start gap-4">
            <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 shrink-0">
              <FaLock size={22} />
            </div>
            <div>
              <h3 className="text-white font-bold text-base mb-1">Offline & Local Only</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                High scores and game preferences stay strictly on your own device's local storage.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition-all rounded-2xl p-5 backdrop-blur-md flex items-start gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400 shrink-0">
              <FaChild size={22} />
            </div>
            <div>
              <h3 className="text-white font-bold text-base mb-1">Family & Kids Friendly</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Fully compliant with COPPA & GDPR. Safe for players of all ages with zero ad profiling.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Detailed Legal Sections */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-2xl space-y-8"
        >
          {/* Section 1 */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/20">
                1
              </span>
              <h2 className="text-xl font-bold text-white">Introduction</h2>
            </div>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed pl-11">
              Welcome to <strong className="text-white font-semibold">CyberTap</strong>! This Privacy Policy explains our commitment to protecting player privacy. CyberTap is a simple, casual arcade game developed by <strong className="text-white font-semibold">Christian Maximillian</strong>. We believe in providing an entertaining, distraction-free gaming experience where user privacy is respected by default.
            </p>
          </section>

          <hr className="border-slate-800/80" />

          {/* Section 2 */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/20">
                2
              </span>
              <h2 className="text-xl font-bold text-white">Information Collection and Use</h2>
            </div>
            <div className="pl-11 space-y-3">
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                <strong className="text-emerald-400 font-semibold">CyberTap does not collect any personal data.</strong>
              </p>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-cyan-400 mt-1 shrink-0" />
                  <span><strong>No Accounts:</strong> You do not need to register, log in, or provide an email address to play.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-cyan-400 mt-1 shrink-0" />
                  <span><strong>No Personal Identifiers:</strong> We do not ask for your name, location, contact details, or phone number.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-cyan-400 mt-1 shrink-0" />
                  <span><strong>No Analytics or Tracking:</strong> We do not track user behavior, session times, or clickstream data.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-cyan-400 mt-1 shrink-0" />
                  <span><strong>No Device Fingerprinting:</strong> We do not access unique device hardware IDs (e.g. IMEI, Advertising ID).</span>
                </li>
              </ul>
            </div>
          </section>

          <hr className="border-slate-800/80" />

          {/* Section 3 */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/20">
                3
              </span>
              <h2 className="text-xl font-bold text-white">Local Data Storage</h2>
            </div>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed pl-11">
              To enhance your gameplay (such as saving your highest scores, sound preferences, or game state), CyberTap may store minimal non-sensitive data locally on your device (using standard browser LocalStorage or local device storage). This data never leaves your device and is never uploaded to any remote server.
            </p>
          </section>

          <hr className="border-slate-800/80" />

          {/* Section 4 */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/20">
                4
              </span>
              <h2 className="text-xl font-bold text-white">Third-Party Services & Advertising</h2>
            </div>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed pl-11">
              CyberTap does not integrate third-party ad networks, telemetry trackers, or profiling SDKs. We do not sell, trade, or share any data with third parties because no data is collected in the first place.
            </p>
          </section>

          <hr className="border-slate-800/80" />

          {/* Section 5 */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/20">
                5
              </span>
              <h2 className="text-xl font-bold text-white">Children's Privacy (COPPA & GDPR)</h2>
            </div>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed pl-11">
              CyberTap is suitable for players of all ages, including children under 13. Because the game does not collect any personal data or implement tracking, it fully complies with the Children’s Online Privacy Protection Act (COPPA) and General Data Protection Regulation (GDPR).
            </p>
          </section>

          <hr className="border-slate-800/80" />

          {/* Section 6 */}
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/20">
                6
              </span>
              <h2 className="text-xl font-bold text-white">Changes to This Privacy Policy</h2>
            </div>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed pl-11">
              We may update this Privacy Policy from time to time to reflect game updates or legal requirements. Any updates will be posted on this page with an updated "Last Updated" date.
            </p>
          </section>

          <hr className="border-slate-800/80" />

          {/* Section 7 - Contact */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/20">
                7
              </span>
              <h2 className="text-xl font-bold text-white">Contact Us</h2>
            </div>
            <div className="pl-11 space-y-4">
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                If you have any questions or feedback regarding CyberTap or this Privacy Policy, please feel free to reach out:
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="https://wa.me/6287774273627"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-green-400 font-medium text-sm border border-slate-700 transition-colors"
                >
                  <FaWhatsapp size={16} /> WhatsApp Support
                </a>
                <a
                  href="https://www.linkedin.com/in/christian-maximillian-20ba05207/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-blue-400 font-medium text-sm border border-slate-700 transition-colors"
                >
                  <FaLinkedinIn size={16} /> LinkedIn Profile
                </a>
              </div>
            </div>
          </section>
        </motion.div>

        {/* Bottom Banner / Footer note */}
        <div className="mt-12 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CyberTap by Christian Maximillian. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
