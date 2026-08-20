
import { FaEnvelope, FaPhone, FaGlobe, FaGithub, FaDownload, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function PortfolioPage() {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    cssEase: "cubic-bezier(0.87, 0, 0.13, 1)",
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  const projects = [
    {
      name: "Phantom Game Studio (Persona 5 Web Experience)",
      client: "Creative Web Lab / Game Dev",
      tech: "React 19, Persona 5 UI System, Web Audio API, Framer Motion",
      desc: "An interactive Persona 5 themed website for a game development studio featuring high-energy crimson aesthetic, dynamic stats inspector, synth audio SFX, and Phantom calling card system.",
      image: "/p5_hero.jpg",
      link: "/creative-web",
      details: ["Persona 5 comic-style visual aesthetics", "Web Audio synth blips & soundboard", "Interactive Palace game showcase"]
    },
    {
      name: "Friendsure Insurance Platform",
      client: "Friendsure",
      tech: "React, Next.js, Prisma, Flutter, NestJS",
      desc: "An end-to-end insurance ecosystem including policy management, real-time claims processing, and a seamless mobile experience for thousands of users.",
      image: "/images/friendsure1.png",
      details: ["Automated policy issuance", "AI-driven claim validation", "Cross-platform mobile app integration"]
    },
    {
      name: "Solubis Fintech & B2B",
      client: "PT Solubis Sukses Gemilang",
      tech: "Node.js, Java Play, Next.js, PostgreSQL",
      desc: "Enterprise FMCG and Fintech application integrating complex payment gateways, financing systems, and supply chain management.",
      image: "/images/solubis1.png",
      details: ["Integrated Midtrans & Xendit", "Built multi-role dashboards", "Migrated legacy Java to Node.js"]
    },
    {
      name: "RTRW Community App",
      client: "RTRW",
      tech: "React, Node.js, Flutter, PostgreSQL",
      desc: "A comprehensive residential management system enabling billing, community posting, and official document requests for over 100+ communities.",
      image: "/images/rtrw1.png",
      details: ["Real-time notifications", "Automated billing system", "High-performance mobile UX"]
    },
    {
      name: "Naturalens Online Shop",
      client: "Naturalens",
      tech: "React, Node.js, Midtrans, PostgreSQL",
      desc: "Robust e-commerce platform for international contact lens distribution with regional optimization and automated inventory tracking.",
      image: "/images/naturalens1.png",
      details: ["Seamless checkout flow", "Inventory management system", "Multi-currency support"]
    },
    {
      name: "Kiss Kanaan LMS",
      client: "Kanaan Education",
      tech: "React, Node.js, WhatsApp Business API",
      desc: "Learning Management System for students and staff with automated attendance and PDF report generation.",
      image: "/images/kanaan1.png",
      details: ["Automated PDF certificates", "Location-based attendance", "Real-time student monitoring"]
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-slate-900 py-24 px-6 overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 skew-x-12 translate-x-24 z-0"></div>

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between relative z-10">
          <div className="md:w-3/5 mb-12 md:mb-0 text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-white text-white mb-6 tracking-tight leading-none">
              BUILDING<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">EXCELLENCE</span>
            </h1>
            <p className="text-xl md:text-2xl font-light text-slate-300 mb-8 max-w-xl">
              Christian Maximillian — Senior Full-Stack Engineer crafting high-performance digital solutions for enterprise & fintech.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-10">
              <a href="mailto:agek002@gmail.com" className="flex items-center gap-2 text-slate-300 hover:text-blue-400 transition-colors bg-white/5 border border-white/10 px-5 py-2.5 rounded-full backdrop-blur-md">
                <span className="text-blue-500"><FaEnvelope /></span> agek002@gmail.com
              </a>
              <a href="tel:+6287774273627" className="flex items-center gap-2 text-slate-300 hover:text-blue-400 transition-colors bg-white/5 border border-white/10 px-5 py-2.5 rounded-full backdrop-blur-md">
                <span className="text-blue-500"><FaPhone /></span> +62 877 7427 3627
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="/Portfolio_Christian.pdf"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-8 rounded-full shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2 hover:-translate-y-1"
              >
                <FaDownload /> Download Resume
              </a>
              <a
                href="https://drive.google.com/file/d/1mLbobso_IOe-eTl29pk2Qs_Z9dBOEP2c"
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 border border-white/20 hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-full backdrop-blur-md transition-all flex items-center justify-center gap-2 hover:-translate-y-1"
              >
                <FaGlobe /> Portfolio Drive
              </a>
            </div>
          </div>

          <div className="md:w-2/5 flex justify-center md:justify-end">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-slate-800 border-4 border-slate-700/50 shadow-2xl overflow-hidden">
                <img src="/images/profile.png" alt="Christian Maximillian" className="w-full h-full object-cover scale-105" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-4">Executive Summary</h3>
          <p className="text-2xl md:text-3xl leading-snug text-slate-800 font-medium">
            With <span className="text-blue-600 font-bold">6+ years</span> of engineering mastery, I specialize in architecting scalable systems that drive business growth for <span className="underline decoration-blue-500/30 decoration-8 underline-offset-4">fintech, insurance, and enterprise SaaS</span>.
          </p>
          <div className="mt-12 flex justify-center gap-12 text-slate-400 font-bold tracking-tighter uppercase text-xs md:text-sm">
            <span>Enterprise Solutions</span>
            <span>Full-Stack Expertise</span>
            <span>Team Leadership</span>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 px-6 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h3 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-2">Technical Proficiency</h3>
              <h2 className="text-4xl font-white text-slate-800">CORE TOOLKIT</h2>
            </div>
            <p className="text-slate-500 font-medium">Standardized technologies for production environments.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SkillCard title="Frontend" skills={["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML"]} />
            <SkillCard title="Backend" skills={["Node.js", "NestJS", "Express", "Java", "Go", "FastAPI", "PHP"]} />
            <SkillCard title="Mobile" skills={["Flutter", "React Native Expo"]} />
            <SkillCard title="Databases" skills={["PostgreSQL", "MySQL", "Prisma ORM", "Supabase", "Redis"]} />
            <SkillCard title="Cloud & Scale" skills={["Docker", "Linux (Ubuntu)", "PM2", "CI/CD", "Git"]} />
            <SkillCard title="AI & Integration" skills={["OpenAI", "LangChain", "OCR", "RabbitMQ", "Quickblox SDK"]} />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h3 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-2">Career Journey</h3>
        <h2 className="text-4xl font-white text-slate-800 mb-16">PROFESSIONAL HISTORY</h2>
        <div className="space-y-1">
          <ExperienceItem
            role="Senior Full-Stack Engineer"
            company="Deptech Digital Indonesia"
            period="Dec 2024 – Present"
            description={[
              "Engineered and scaled React & Next.js web applications using a robust modular component architecture.",
              "Architected high-throughput backend services using NestJS and Node.js, ensuring 99.9% uptime.",
              "Implemented OCR detection, AI pipelines, and RabbitMQ to optimize background task efficiency by 40%.",
              "Spearheaded the 'Friendsure' insurance platform rollout, successfully supporting 10,000+ active users."
            ]}
            tech="React, Next.js, NestJS, Node.js, Flutter, AI APIs"
          />
          <ExperienceItem
            role="IT Head / Lead Full-Stack Developer"
            company="RTRW"
            period="Aug 2023 – Dec 2024"
            description={[
              "Directed cross-functional teams of 5+ developers, achieving 25% faster feature delivery cycles.",
              "Forged advanced database schemas and cloud-native architectures designed for high availability and scale.",
              "Constructed core residential management features used and trusted by 120+ active communities."
            ]}
            tech="React, Node.js, Flutter, PostgreSQL"
          />
          <ExperienceItem
            role="IT Lead Developer"
            company="PT Solubis Sukses Gemilang"
            period="Sep 2022 – Jul 2023"
            description={[
              "Spearheaded engineering teams to modernize and streamline enterprise FMCG platform development.",
              "Executed a system-wide migration from Java to Node.js, slashing application latency by 60%.",
              "Orchestrated the development of responsive Next.js applications, enhancing user engagement by 35%."
            ]}
            tech="Next.js, Node.js, Java Play, PostgreSQL"
          />
          <ExperienceItem
            role="Full-Stack Developer"
            company="PT Solubis Sukses Gemilang"
            period="Jan 2022 – Sep 2022"
            description={[
              "Engineered high-traffic FMCG systems processing over 5,000 daily transactions with zero downtime.",
              "Constructed scalable REST APIs and intuitive dashboards for enterprise-level administration.",
              "Integrated communication SDKs (Zoom, Quickblox) and Verihub KYC, streamlining user onboarding."
            ]}
            tech="Node.js, Express, JavaScript, REST APIs"
          />
          <ExperienceItem
            role="Full-Stack Developer"
            company="PT Info Teknologi Mandiri"
            period="Feb 2019 – Dec 2021"
            description={[
              "Developed enterprise LMS, Fintech apps, and internal tools with a focus on security and performance.",
              "Launched 5+ Flutter mobile applications featuring seamless real-time Firebase integrations.",
              "Engineered cross-platform dashboards for real-time trading and insurance monitoring."
            ]}
            tech="React, Next.js, Flutter, Firebase"
          />
        </div>
      </section>

      {/* Projects Slider Section */}
      <section className="py-24 px-6 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-sm font-bold text-blue-400 tracking-widest uppercase mb-2">Portfolio</h3>
            <h2 className="text-4xl md:text-5xl font-white mb-4 uppercase">Featured Cases</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">A selection of enterprise-grade projects delivered with high technical standards.</p>
          </div>

          <div className="portfolio-slider">
            <Slider {...sliderSettings}>
              {projects.map((project, idx) => (
                <div key={idx} className="outline-none">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-4">
                    <div className="relative group overflow-hidden rounded-2xl shadow-2xl bg-slate-800 border border-white/5">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-auto aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                      <div className="absolute bottom-6 left-6">
                        <span className="text-xs font-bold text-blue-400 bg-blue-400/10 px-3 py-1 rounded-md backdrop-blur-md border border-blue-400/20">
                          {project.tech}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-2">{project.client}</h4>
                        <h3 className="text-3xl md:text-4xl font-white leading-tight">{project.name}</h3>
                      </div>
                      <p className="text-slate-400 text-lg leading-relaxed">{project.desc}</p>
                      <ul className="space-y-3">
                        {project.details.map((detail, i) => (
                          <li key={i} className="flex items-center gap-3 text-slate-300">
                            <div className="w-5 h-5 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                            </div>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>

      {/* Education & Languages */}
      <section className="py-24 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h3 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-6">Background</h3>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative group overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
            <h4 className="font-white text-2xl text-slate-800 mb-1">Informatics Engineering</h4>
            <p className="text-blue-600 font-bold mb-4">Tarumanagara University</p>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-white text-slate-900 tracking-tighter">3.91</span>
              <span className="text-slate-400 font-bold pb-1 text-lg">/ 4.00 GPA</span>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-6">Communications</h3>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">
              <span className="font-bold text-slate-800 italic">Indonesian</span>
              <span className="text-xs font-white bg-blue-600 text-white px-3 py-1 rounded-full uppercase">Native</span>
            </div>
            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">
              <span className="font-bold text-slate-800 italic">English</span>
              <span className="text-xs font-white bg-blue-600 text-white px-3 py-1 rounded-full uppercase">Full Professional</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

// Arrow Components for Slider
function NextArrow({ onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="absolute -right-12 top-1/2 -translate-y-1/2 z-10 p-4 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all hidden xl:block"
    >
      <FaChevronRight size={20} />
    </button>
  );
}

function PrevArrow({ onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="absolute -left-12 top-1/2 -translate-y-1/2 z-10 p-4 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all hidden xl:block"
    >
      <FaChevronLeft size={20} />
    </button>
  );
}

// Helper Components

function SkillCard({ title, skills }: { title: string, skills: string[] }) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all group">
      <h4 className="font-white text-xl text-slate-900 mb-6 flex items-center gap-3">
        <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
        {title}
      </h4>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <span key={i} className="text-xs font-bold bg-slate-100 text-slate-500 px-4 py-2 rounded-xl group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function ExperienceItem({ role, company, period, description, tech }: { role: string, company: string, period: string, description: string[], tech?: string }) {
  return (
    <div className="group py-12 border-b border-slate-100 last:border-0">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-3">
          <p className="text-xs font-white text-blue-600 uppercase tracking-widest mb-2">{period}</p>
          <h4 className="font-white text-2xl text-slate-900 leading-none group-hover:text-blue-600 transition-colors">{company}</h4>
          <p className="text-slate-400 font-bold mt-1 uppercase text-sm">{role}</p>
        </div>
        <div className="md:col-span-9">
          <ul className="space-y-4">
            {description.map((item, i) => (
              <li key={i} className="text-slate-600 leading-relaxed text-lg flex items-start gap-4">
                <div className="mt-2.5 w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"></div>
                {item}
              </li>
            ))}
          </ul>
          {tech && (
            <div className="mt-8 flex flex-wrap gap-2">
              {tech.split(", ").map((t, i) => (
                <span key={i} className="text-[10px] font-white uppercase tracking-widest bg-slate-900 text-slate-400 px-3 py-1 rounded-md">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
