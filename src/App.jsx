import React, { useState, useEffect, useRef } from 'react';
import { 
  Building2, 
  HardHat, 
  ShieldCheck, 
  Gavel, 
  Users, 
  ChevronDown,
  Phone, 
  Mail, 
  MapPin, 
  ExternalLink,
  Menu,
  X,
  FileText,
  Award,
  Globe,
  Cpu,
  Sparkles,
  Send,
  Loader2,
  AlertCircle,
  Zap,
  Target,
  History,
  Briefcase,
  Eye,
  Landmark,
  ChartNoAxesCombined,
  PackageSearch,
  Waves,
  WavesLadder,
  TrafficCone,
  Construction,
  Pickaxe,
  ShieldUser,
  Timer,
  Handshake,
  Cog,
  Earth
} from 'lucide-react';
import './web design.css';
import logo from './assets/Logo Icon.png';
import FounderTimeline from './FounderTimeline';
import ClientSection from "./ClientSection";
import AboutBook from "./AboutBook";
import { ScrollScrubHero, ScrollReveal } from "./ScrollAnimations";
import CapabilitiesScrollSection from "./CapabilitiesScrollSection";
import MissionObjectives from "./MissionObjectives";
import OurVisionSection from "./OurVisionSection";
import BoardOfDirectors from "./BoardOfDirectors";
import Cfo from "./Cfo";
import Ceo from "./Ceo";

const apiKey = ""; // Managed by environment

const App = () => {
  const [currentPage, setCurrentPage] = useState(() => {
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const requestedPage = new URLSearchParams(window.location.search).get('page');
    return currentPath === '/jaykumarpatel' || requestedPage === 'ceo' ? 'ceo' : 'home';
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAboutMenuOpen, setIsAboutMenuOpen] = useState(false);
  const [isLeadershipMenuOpen, setIsLeadershipMenuOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  
  // Custom Brand Color: #117072
  const brandColor = "#117072";

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
    setIsAboutMenuOpen(false);
    setIsLeadershipMenuOpen(false);

    const currentUrl = new URL(window.location.href);
    if (currentPage === 'ceo') {
      currentUrl.pathname = '/jaykumarpatel';
      currentUrl.searchParams.delete('page');
    } else if (
      currentUrl.pathname.replace(/\/+$/, '') === '/jaykumarpatel' ||
      currentUrl.searchParams.get('page') === 'ceo'
    ) {
      currentUrl.pathname = '/';
      currentUrl.searchParams.delete('page');
    }
    window.history.replaceState(window.history.state, '', currentUrl);
  }, [currentPage]);

  const navigateToLeadership = (page) => {
    setIsAboutMenuOpen(false);
    setIsLeadershipMenuOpen(false);
    setIsMenuOpen(false);
    setCurrentPage(page);
  };

  // --- Gemini API Logic ---
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState("");
  const [activeInsight, setActiveInsight] = useState(null);
  const [chatHistory, setChatHistory] = useState([
    { role: 'ai', text: 'Welcome to the Hi-Tech Intelligence Portal. How can I assist with your infrastructure requirements today?' }
  ]);
  const [userInput, setUserInput] = useState("");
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, aiLoading]);

  const callGemini = async (prompt, type = 'general') => {
    setAiLoading(true);
    let retries = 0;
    const maxRetries = 5;
    
    let systemPrompt = "You are the Hi-Tech Infraspace AI Consultant. Professional, technical, and concise.";
    
    if (type === 'analysis') {
      systemPrompt = "You are a Government Bid Specialist for Hi-Tech Infraspace. Analyze the project solicitation and provide a 3-bullet point feasibility summary focusing on compliance, technical complexity, and strategic alignment.";
    } else if (type === 'insight') {
      systemPrompt = "You are a Technical Engineering Specialist. Explain the following construction technology or method in simple yet professional terms for a government stakeholder. Focus on ROI and durability.";
    }

    while (retries < maxRetries) {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            systemInstruction: { parts: [{ text: systemPrompt }] }
          })
        });

        if (!response.ok) throw new Error('API Error');
        
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        
        if (type === 'analysis' || type === 'insight') {
          setAiResponse(text);
        } else {
          setChatHistory(prev => [...prev, { role: 'ai', text }]);
        }
        setAiLoading(false);
        return;
      } catch (err) {
        retries++;
        const delay = Math.pow(2, retries) * 500;
        await new Promise(res => setTimeout(res, delay));
      }
    }
    setAiLoading(false);
    const errorMsg = "Service temporarily unavailable. Please contact the Hi-Tech Engineering team.";
    if (type !== 'general') setAiResponse(errorMsg);
    else setChatHistory(prev => [...prev, { role: 'ai', text: errorMsg }]);
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!userInput.trim()) return;
    const msg = userInput;
    setChatHistory(prev => [...prev, { role: 'user', text: msg }]);
    setUserInput("");
    callGemini(msg);
  };

  const Navbar = () => (
    <nav className="site-navbar fixed top-0 left-0 w-full z-50">
     <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center h-[82px]">
          <div className="navbar-brand flex items-center gap-3 cursor-pointer shrink-0" onClick={() => setCurrentPage('home')}>
            <div className="navbar-logo-wrap flex items-center justify-center rounded-xl" >
              <img 
                src={logo} 
                alt="Hi-Tech Infraspace Logo" 
                className="h-[52px] w-[52px] rounded-lg object-contain"
              />
            </div>
            <div className="leading-none">
              <span className="navbar-brand-name block text-lg md:text-[21px] text-slate-900 uppercase">
                Hi-Tech <span style={{ color: brandColor }}>Infraspace</span>
              </span>
              <p className="navbar-brand-tagline hidden sm:block mt-1 text-[8px] md:text-[9px] text-slate-500 uppercase"></p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-1">
            {['home', 'projects', 'services'].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`navbar-link ${currentPage === page ? 'navbar-link-active' : ''}`}
                style={{ color: currentPage === page ? brandColor : undefined }}
              >
                {page}
              </button>
            ))}

            <div
              className="navbar-about-dropdown relative"
              onMouseEnter={() => setIsAboutMenuOpen(true)}
              onMouseLeave={() => setIsAboutMenuOpen(false)}
            >
              <button
                onClick={() => setIsAboutMenuOpen((open) => !open)}
                className={`navbar-link ${['about', 'board-of-directors', 'cfo', 'ceo'].includes(currentPage) ? 'navbar-link-active' : ''}`}
                style={{ color: ['about', 'board-of-directors', 'cfo', 'ceo'].includes(currentPage) ? brandColor : undefined }}
                aria-haspopup="true"
                aria-expanded={isAboutMenuOpen}
              >
                About
                <ChevronDown className={`ml-1.5 h-3.5 w-3.5 transition-transform ${isAboutMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isAboutMenuOpen && (
                <div className="navbar-about-menu absolute right-0 top-[82px] w-60">
                  <div
                    className="navbar-leadership-dropdown"
                    onMouseEnter={() => setIsLeadershipMenuOpen(true)}
                    onMouseLeave={() => setIsLeadershipMenuOpen(false)}
                  >
                    <button
                      type="button"
                      className="navbar-leadership-trigger"
                      aria-haspopup="true"
                      aria-expanded={isLeadershipMenuOpen}
                      onClick={() => setIsLeadershipMenuOpen((open) => !open)}
                    >
                      Leadership
                      <ChevronDown className={`h-4 w-4 transition-transform ${isLeadershipMenuOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isLeadershipMenuOpen && (
                      <div className="navbar-leadership-menu">
                        <button type="button" onClick={() => navigateToLeadership('board-of-directors')}>
                          Board of Directors
                        </button>
                        <button type="button" onClick={() => navigateToLeadership('cfo')}>
                          CFO
                        </button>
                        <button type="button" onClick={() => navigateToLeadership('ceo')}>
                          CEO
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setCurrentPage('contact')}
              className={`navbar-link ${currentPage === 'contact' ? 'navbar-link-active' : ''}`}
              style={{ color: currentPage === 'contact' ? brandColor : undefined }}
            >
              contact
            </button>
            <button 
              onClick={() => setIsAiOpen(true)}
              className="navbar-ai-button ml-3 flex items-center gap-2 text-white px-5 py-3 rounded-full whitespace-nowrap"
              style={{ backgroundColor: brandColor }}
            >
              <Sparkles className="h-4 w-4" /> AI Consultant
            </button>
          </div>

          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="navbar-mobile-toggle p-2.5 text-slate-700 outline-none" aria-label="Toggle navigation">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="navbar-mobile-menu lg:hidden animate-in slide-in-from-top duration-300 overflow-hidden">
          <div className="max-w-[90rem] mx-auto flex flex-col px-4 py-4 space-y-2">
            {['home', 'projects', 'services'].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`navbar-mobile-link text-left py-3 px-4 rounded-lg ${currentPage === page ? 'bg-teal-50 border-l-4 border-[#117072]' : 'border-l-4 border-transparent text-slate-500'}`}
                style={{ color: currentPage === page ? brandColor : '' }}
              >
                {page}
              </button>
            ))}
            <div>
              <button
                type="button"
                onClick={() => setIsAboutMenuOpen((open) => !open)}
                className={`navbar-mobile-link w-full flex items-center justify-between text-left py-3 px-4 rounded-lg ${['about', 'board-of-directors', 'cfo', 'ceo'].includes(currentPage) ? 'bg-teal-50 border-l-4 border-[#117072]' : 'border-l-4 border-transparent text-slate-500'}`}
                style={{ color: ['about', 'board-of-directors', 'cfo', 'ceo'].includes(currentPage) ? brandColor : '' }}
                aria-expanded={isAboutMenuOpen}
              >
                About
                <ChevronDown className={`h-4 w-4 transition-transform ${isAboutMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              {isAboutMenuOpen && (
                <div className="navbar-mobile-submenu ml-4 mt-1 pl-3 border-l border-slate-200">
                  <button
                    type="button"
                    className="navbar-mobile-leadership-trigger flex w-full items-center justify-between"
                    onClick={() => setIsLeadershipMenuOpen((open) => !open)}
                    aria-expanded={isLeadershipMenuOpen}
                  >
                    Leadership
                    <ChevronDown className={`h-4 w-4 transition-transform ${isLeadershipMenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isLeadershipMenuOpen && (
                    <div className="navbar-mobile-leadership-submenu ml-3 border-l border-slate-200 pl-3">
                      <button type="button" onClick={() => navigateToLeadership('board-of-directors')}>
                        Board of Directors
                      </button>
                      <button type="button" onClick={() => navigateToLeadership('cfo')}>
                        CFO
                      </button>
                      <button type="button" onClick={() => navigateToLeadership('ceo')}>
                        CEO
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            <button
              onClick={() => setCurrentPage('contact')}
              className={`navbar-mobile-link text-left py-3 px-4 rounded-lg ${currentPage === 'contact' ? 'bg-teal-50 border-l-4 border-[#117072]' : 'border-l-4 border-transparent text-slate-500'}`}
              style={{ color: currentPage === 'contact' ? brandColor : '' }}
            >
              contact
            </button>
            <button 
              onClick={() => { setIsAiOpen(true); setIsMenuOpen(false); }}
              className="flex items-center justify-center gap-2 text-white px-4 py-3 rounded-sm shadow-lg w-full"
              style={{ backgroundColor: brandColor }}
            >
              <Sparkles className="h-4 w-4" /> AI Consultant
            </button>
          </div>
        </div>
      )}
    </nav>
  );

  const Footer = () => (
    <footer className="bg-slate-900 text-slate-400 py-16 w-full">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
        <div className="col-span-1">
          <div className="flex items-center space-x-2 mb-6">
            <div className="p-1.5 rounded text-white" style={{ backgroundColor: brandColor }}>
              <Cpu className="h-5 w-5" />
            </div>
            <span className="text-xl font-black text-white tracking-tighter uppercase italic">Hi-Tech</span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            To be recognized as a leading government contractor delivering infrastructure that strengthens communities and supports sustainable development.
          </p>
        </div>
        <div>
          <h4 className="text-white font-black mb-6 uppercase text-xs tracking-widest">Navigation</h4>
          <ul className="space-y-3 text-sm font-medium">
            <li className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('home')}>Home</li>
            <li className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('projects')}>Projects</li>
            <li className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('services')}>Services</li>
            <li className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('about')}>About</li>
            <li><a href="/jaykumarpatel" className="hover:text-white">CEO: Mr. Jaykumar Patel</a></li>
            <li className="hover:text-white cursor-pointer" onClick={() => setCurrentPage('contact')}>Contact Us</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-black mb-6 uppercase text-xs tracking-widest">Compliance</h4>
          <ul className="space-y-3 text-sm">
            <li>• PWD Registered</li>
            <li>• MSME Certified</li>
            <li>• Zero LTI Policy</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-black mb-6 uppercase text-xs tracking-widest">Headquarters</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start space-x-3">
              <MapPin className="h-4 w-4 shrink-0 mt-1" style={{ color: brandColor }} /> 
              <span>Rajkot, Gujarat, India</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="h-4 w-4 shrink-0" style={{ color: brandColor }} /> 
              <span>system@hitechinfraspace.com</span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );

  function Counter({ target, suffix = "", duration = 2000 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const [start, setStart] = useState(false);

    useEffect(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setStart(true);
            observer.disconnect();
          }
        },
        { threshold: 0.5 }
      );

      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }, []);

    useEffect(() => {
      if (!start) return;

      let startValue = 0;
      const increment = target / (duration / 16);
      let animationFrame;

      const updateCounter = () => {
        startValue += increment;

        if (startValue >= target) {
          setCount(target);
          cancelAnimationFrame(animationFrame);
        } else {
          setCount(Math.floor(startValue));
          animationFrame = requestAnimationFrame(updateCounter);
        }
      };

      animationFrame = requestAnimationFrame(updateCounter);
      return () => cancelAnimationFrame(animationFrame);
    }, [start, target, duration]);

    return (
      <span ref={ref}>
        {count}
        {suffix}
      </span>
    );
  }

  const HomePage = () => (
    <div className="animate-in fade-in duration-700 w-full">
      <ScrollScrubHero
        brandColor={brandColor}
        onExploreProjects={() => setCurrentPage('projects')}
      />

      <section className="bg-white py-12 md:py-20 border-b border-slate-100 w-full">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {[
            { label: 'Projects Completed', value: 48, suffix: '+' },
            { label: 'Years Experience', value: 30, suffix: '+' },
            { label: 'Projects Executed', value: 85, prefix: '₹', suffix: '+ Crore' },
            { label: 'Major Safety Incidents', value: 0, suffix: '' }
          ].map((stat, i) => (
            <ScrollReveal key={i} delay={i * 100} direction="up">
              <div className="border-l-2 pl-4 md:pl-8 border-slate-100 hover:border-[#117072] transition-colors duration-300">
                <div className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-1 tracking-tighter">
                  {stat.prefix && stat.prefix}
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-slate-400 text-[8px] md:text-[10px] font-bold uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Numbered 01-05 Capabilities Scrollytelling Showcase */}
      <CapabilitiesScrollSection brandColor={brandColor} />

      {/* Mission Part */}
      <section className="mission-section relative py-16 md:py-24 w-full">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <ScrollReveal direction="up" className="mission-title-reveal">
            <h2 className="mission-title mb-12">
              Our Mission
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up">
            <MissionObjectives />
          </ScrollReveal>
        </div>
      </section>   

      <OurVisionSection />

      {/* Timeline */}
      <section>
        <FounderTimeline/>  
      </section>

      <section className="py-20 md:py-28 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <ClientSection/>
        </div>
      </section>

      <section>    
        <div>
          <AboutBook />
        </div>
      </section>
    </div>
  );

  const projects = [
    {
      id: "water",
      title: "Water Supply Project",
      location: "Rajkot, Gujarat",
      Category: "Water Supply",
      description:
        "Executed underground water supply pipeline installation including trench excavation, DI/HDPE pipe laying, valve chamber construction, hydro testing, and commissioning across key service zones in Rajkot, Gujarat, ensuring improved water pressure and distribution efficiency.",
      images: ["/DWC.png", "Rajkot/RJJK Work.jpeg", "Rajkot/RJJK Work1.jpeg", "Rajkot/RJJK Work2.jpeg", "Rajkot/RJJK Work3.jpeg", "Rajkot/RJJK Work4.jpeg", "Rajkot/RJJK Work5.jpeg", "Rajkot/RJK(mid).jpeg", "Rajkot/RJK(mid)1.jpeg", "Rajkot/RJK(Comp).jpeg", "Rajkot/RJK(Comp)1.jpeg", "Rajkot/RJK(Comp)2.jpeg", "Rajkot/RJK(Comp)3.jpeg", "Rajkot/RJK(Comp)4.jpeg"]
    },
    {
      id: "sewage",
      title: "Sewerage System Project",
      location: "Ujjain, MP",
      Category: "Sewerage System",
      description:
        "Execution of an underground sewage collection network including RCC NP3 pipeline installation, manhole construction, and precise gradient alignment for efficient wastewater flow. The system was integrated with the municipal drainage network and connected to the Sewage Treatment Plant (STP).Work was carried out in active urban zones with controlled excavation, dewatering management, and complete surface restoration, in compliance with municipal engineering standards and quality protocols.",
      images: ["/sewer.webp", "Ujjain/UJN(STR)1.jpeg", "Ujjain/UJN(WRK).jpeg",  "Ujjain/UJN(WRK)2.jpeg", "Ujjain/UJN(WRK)3.jpeg", "Ujjain/UJN(WRK)5.jpeg", "Ujjain/UJN(WRK)6.jpeg", "Ujjain/UJN(CMP)1.jpeg", "Ujjain/UJN(WRK)1.jpeg", "Ujjain/UJN(WRK)7.jpeg", "Ujjain/UJN(WRK)8.jpeg",
               "Ujjain/UJN(CMP)2.jpeg", "Ujjain/UJN(CMP)3.jpeg"]
    }
  ];

  const ProjectsPage = ({ setSelectedProject, setCurrentPage }) => (
    <div className="bg-white min-h-screen">
      <div className="py-16 max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-black mb-12">
          Mission Critical Portfolio
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((proj, idx) => (
            <ScrollReveal key={proj.id} delay={idx * 150} direction="up">
              <div
                onClick={() => {
                  setSelectedProject(proj);
                  setCurrentPage("projectDetails");
                }}
                className="relative overflow-hidden aspect-video group cursor-pointer rounded-sm shadow-sm hover:shadow-2xl transition-shadow duration-500"
              >
                <img
                  src={proj.images[0]}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-xs uppercase tracking-widest opacity-70">
                    {proj.location}
                  </p>
                  <h3 className="text-2xl font-bold uppercase italic">
                    {proj.title}
                  </h3>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );

  const ProjectDetailsPage = ({ project, setCurrentPage }) => {
    if (!project) return null;

    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
      const handleScroll = () => setScrollY(window.scrollY);
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
      <div className="bg-white min-h-screen animate-in slide-in-from-bottom-4 duration-500">
        <div className="relative h-[60vh] w-full overflow-hidden">
          <img
            src={project.images[0]}
            alt={project.title}
            style={{ transform: `translateY(${scrollY * 0.3}px)` }}
            className="w-full h-full object-cover transition-transform duration-75 will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          <div className="absolute bottom-12 left-8 md:left-16 text-white max-w-3xl">
            <p className="text-xs uppercase tracking-widest opacity-70 mb-2">
              {project.location}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase italic tracking-tighter leading-tight">
              {project.title}
            </h1>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16">
          <button
            onClick={() => setCurrentPage("projects")}
            className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-12 hover:opacity-60 transition"
          >
            ← Back to Projects
          </button>

          <div className="grid md:grid-cols-3 gap-12 mb-20">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-black uppercase italic mb-6">
                Scope of Work
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                {project.description}
              </p>
            </div>

            <div className="border-l pl-8">
              <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-slate-500">
                Project Info
              </h3>
              <p className="text-sm mb-2">
                <span className="font-semibold">Location:</span> {project.location}
              </p>
              <p className="text-sm">
                <span className="font-semibold">Category:</span> {project.Category}
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-black uppercase italic mb-10">
              Work Gallery
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {project.images.slice(1).map((img, index) => (
                <div key={index} className="overflow-hidden group">
                  <img
                    src={img}
                    alt=""
                    loading="lazy"
                    className="w-full h-72 object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ServicesPage = () => {
    const [solicitation, setSolicitation] = useState("");
    
    const services = [
      {
        id: 'Water',
        title: "Water Supply & Pipe Laying",
        icon: <Waves className="h-6 w-6" />,
        desc: "We execute water supply and pipeline projects with accuracy and durability, ensuring efficient distribution systems that serve communities reliably.",
        aiPrompt: "Explain the standard procedures and quality standards involved in urban water supply pipe laying projects."
      },
      {
        id: 'Sewerage',
        title: "Sewerage Systems",
        icon: <WavesLadder className="h-6 w-6" />,
        desc: "We develop and maintain structured sewer networks that support sanitation, environmental safety, and long-term urban sustainability.",
        aiPrompt: "Describe the execution process and compliance standards for urban sewerage system projects."
      },
      {
        id: 'Road',
        title: "CC Road Construction",
        icon: <TrafficCone className="h-6 w-6" />,
        desc: "We construct durable cement concrete roads designed for strength, load capacity, and long service life under demanding conditions.",
        aiPrompt: "Describe the technical execution and quality standards followed in CC road construction projects."
      },
      {
        id: 'Civil',
        title: "Civil Works",
        icon: <Construction className="h-6 w-6" />,
        desc: "From foundations to structural development, we deliver comprehensive civil construction services with strict quality and compliance standards.",
        aiPrompt: "Describe the execution standards and quality assurance processes in civil works projects."
      },
      {
        id: 'Labour',
        title: "Labour Supply",
        icon: <Pickaxe className="h-6 w-6" />,
        desc: "We provide skilled and semi-skilled workforce support to ensure smooth project execution and operational efficiency.",
        aiPrompt: "Describe the professional workforce management practices in construction labour supply services."
      }  
    ];

    const getInsight = (prompt, id) => {
      setActiveInsight(id);
      setAiResponse("");
      callGemini(prompt, 'insight');
    };
    
    return (
      <div className="bg-slate-50 min-h-screen w-full">
        <div className="bg-slate-900 py-16 md:py-24 px-4 text-center border-b-8 border-[#117072] w-full">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter">Core Capabilities</h1>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto font-medium text-sm md:text-base px-4">Providing the technical backbone for national stability and municipal growth.</p>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
          <div className="grid lg:grid-cols-12 gap-8 md:gap-16">
            <div className="lg:col-span-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {services.map((service, idx) => (
                  <ScrollReveal key={service.id} delay={idx * 100} direction="up">
                    <div className="h-full bg-white p-6 md:p-8 shadow-sm border border-slate-200 group hover:border-[#117072] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 rounded-sm">
                      <div className="p-3 bg-slate-50 rounded w-fit mb-6 text-[#117072] group-hover:bg-[#117072] group-hover:text-white transition-colors">
                        {service.icon}
                      </div>
                      <h3 className="text-lg md:text-xl font-black text-slate-900 uppercase italic mb-4">{service.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">{service.desc}</p>
                      <button 
                        onClick={() => getInsight(service.aiPrompt, service.id)}
                        className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity"
                        style={{ color: brandColor }}
                      >
                        <Sparkles className="h-3 w-3" /> Get Tech Insight
                      </button>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <div className="bg-slate-900 p-6 md:p-10 text-white shadow-2xl relative rounded-sm">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Sparkles className="h-24 w-24 md:h-32 md:w-32" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter mb-4 text-white">✨ Strategic Bid Analyzer</h3>
                  <p className="text-slate-400 text-xs md:text-sm mb-8 leading-relaxed">
                    Paste your project solicitation or RFP technical requirements below. Our Gemini-powered engine will provide a feasibility assessment based on FAR standards.
                  </p>
                  <textarea 
                    className="w-full h-40 bg-slate-800 p-4 md:p-6 text-sm text-white border border-slate-700 outline-none focus:border-[#117072] transition-colors rounded-sm" 
                    placeholder="Enter solicitation text..."
                    value={solicitation}
                    onChange={(e) => setSolicitation(e.target.value)}
                  />
                  <button 
                    onClick={() => { setActiveInsight('bid'); callGemini(solicitation, 'analysis'); }}
                    disabled={!solicitation || aiLoading}
                    className="mt-6 w-full sm:w-auto px-10 py-4 text-white text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50 hover:scale-[1.02] transition-transform rounded-sm"
                    style={{ backgroundColor: brandColor }}
                  >
                    {aiLoading && activeInsight === 'bid' ? <Loader2 className="animate-spin h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                    Analyze Strategic Alignment
                  </button>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-4 self-start">
              <div className="lg:sticky lg:top-[120px] space-y-6 h-fit">
                <div className="bg-white p-6 md:p-8 border border-slate-200 shadow-xl rounded-sm">
                  <h3 className="text-base md:text-lg font-black uppercase italic tracking-tighter mb-6 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 shrink-0" style={{ color: brandColor }} /> AI Output
                  </h3>
                  
                  {aiLoading && activeInsight !== 'bid' ? (
                    <div className="py-12 flex flex-col items-center justify-center text-slate-400 space-y-4">
                      <Loader2 className="h-8 w-8 animate-spin" />
                      <p className="text-[10px] font-bold uppercase tracking-widest">Processing...</p>
                    </div>
                  ) : aiResponse ? (
                    <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                      <div className="text-xs md:text-sm leading-relaxed text-slate-700 whitespace-pre-wrap font-medium bg-slate-50 p-4 md:p-6 border-l-4 border-[#117072]">
                        {aiResponse}
                      </div>
                      <button 
                        onClick={() => { setAiResponse(""); setActiveInsight(null); }}
                        className="mt-4 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900"
                      >
                        Clear Results
                      </button>
                    </div>
                  ) : (
                    <div className="py-8 text-center border-2 border-dashed border-slate-100 px-6 rounded-sm">
                      <AlertCircle className="h-8 w-8 text-slate-100 mx-auto mb-4" />
                      <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Select a Service Insight to begin</p>
                    </div>
                  )}
                </div>

                <div className="bg-[#117072] p-6 md:p-8 text-white rounded-sm shadow-lg">
                  <h4 className="font-black uppercase italic mb-4 text-sm md:text-base">Contracting Hotline</h4>
                  <p className="text-[10px] md:text-xs text-white/80 leading-relaxed mb-6">Connect directly with our GSA/FAR compliance officers for priority inquiries.</p>
                  <button className="w-full bg-white text-[#117072] py-4 text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-colors rounded-sm">
                    Request Secure Call
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ContactPage = () => {
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionError, setSubmissionError] = useState("");

    const handleSubmit = async (event) => {
      event.preventDefault();
      const formElement = event.currentTarget;
      setSubmitted(false);
      setSubmissionError("");
      setIsSubmitting(true);
      const form = new FormData(formElement);
      const name = form.get('name');
      const email = form.get('email');
      const phone = form.get('phone');
      const subject = form.get('subject');
      const message = form.get('message');
      const webhookUrl = import.meta.env.VITE_CONTACT_WEBHOOK_URL;

      if (webhookUrl) {
        try {
          await fetch(webhookUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
            body: JSON.stringify({ name, email, phone, subject, message })
          });
          setSubmitted(true);
          formElement.reset();
        } catch (error) {
          setSubmissionError("Your inquiry could not be submitted. Please email system@hitechinfraspace.com.");
        } finally {
          setIsSubmitting(false);
        }
        return;
      }

      const body = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || 'Not provided'}`,
        '',
        message
      ].join('\n');

      window.location.href = `mailto:system@hitechinfraspace.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setSubmitted(true);
      setIsSubmitting(false);
    };

    return (
      <div className="animate-in fade-in duration-500 bg-white w-full">
        <section className="relative overflow-hidden bg-slate-950 py-16 md:py-24">
          <div className="absolute inset-0 opacity-10" aria-hidden="true">
            <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full border border-teal-300" />
            <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full border border-teal-300" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 text-center">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.35em] text-teal-300">Start a conversation</p>
            <h1 className="text-4xl font-black uppercase italic tracking-tight text-white md:text-6xl">Contact Us</h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
              Discuss a project, request information, or connect with the Hi-Tech Infraspace team.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-24">
          <div className="space-y-5">
            <div className="border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#117072] text-white">
                <Mail className="h-5 w-5" />
              </div>
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Email</p>
              <a className="mt-2 block text-base font-bold text-slate-900 hover:text-[#117072]" href="mailto:system@hitechinfraspace.com">
                system@hitechinfraspace.com
              </a>
            </div>

            <div className="border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#117072] text-white">
                <MapPin className="h-5 w-5" />
              </div>
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Location</p>
              <p className="mt-2 text-base font-bold text-slate-900">Rajkot, Gujarat, India</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Rajkot%2C%20Gujarat%2C%20India"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#117072]"
              >
                View on map <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="border-l-4 border-[#117072] bg-teal-50 p-6">
              <h2 className="font-black uppercase tracking-tight text-slate-900">Business inquiries</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Share your project scope, location, timeline, and requirements. Our team will respond by email.
              </p>
            </div>
          </div>

          <div className="border border-slate-200 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)] md:p-8">
            <h2 className="mb-7 text-2xl font-black uppercase italic tracking-tight text-slate-900">Send a Message</h2>
            {submitted && (
              <div className="mb-6 border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-semibold text-[#117072]" role="status">
                {import.meta.env.VITE_CONTACT_WEBHOOK_URL
                  ? "Thank you. Your inquiry has been submitted."
                  : "Your email application should now be open with your message ready to send."}
              </div>
            )}
            {submissionError && (
              <div className="mb-6 border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">
                {submissionError}
              </div>
            )}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-600">
                Name *
                <input name="name" required autoComplete="name" className="mt-2 w-full rounded-sm border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium normal-case tracking-normal text-slate-900 outline-none focus:border-[#117072]" placeholder="Your full name" />
              </label>
              <label className="text-xs font-black uppercase tracking-widest text-slate-600">
                Email *
                <input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-sm border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium normal-case tracking-normal text-slate-900 outline-none focus:border-[#117072]" placeholder="you@company.com" />
              </label>
              <label className="text-xs font-black uppercase tracking-widest text-slate-600">
                Phone
                <input name="phone" type="tel" autoComplete="tel" className="mt-2 w-full rounded-sm border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium normal-case tracking-normal text-slate-900 outline-none focus:border-[#117072]" placeholder="+91" />
              </label>
              <label className="text-xs font-black uppercase tracking-widest text-slate-600">
                Subject *
                <select name="subject" required className="mt-2 w-full rounded-sm border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium normal-case tracking-normal text-slate-900 outline-none focus:border-[#117072]">
                  <option value="">Select a subject</option>
                  <option value="Project Inquiry">Project Inquiry</option>
                  <option value="Government Tender / Bid">Government Tender / Bid</option>
                  <option value="Vendor / Supplier Inquiry">Vendor / Supplier Inquiry</option>
                  <option value="Career Inquiry">Career Inquiry</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </label>
              <label className="text-xs font-black uppercase tracking-widest text-slate-600 sm:col-span-2">
                Message *
                <textarea name="message" required rows="6" className="mt-2 w-full resize-y rounded-sm border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium normal-case tracking-normal text-slate-900 outline-none focus:border-[#117072]" placeholder="Tell us about your requirement..." />
              </label>
              <button type="submit" disabled={isSubmitting} className="flex items-center justify-center gap-2 rounded-sm px-6 py-4 text-sm font-black uppercase tracking-widest text-white shadow-lg transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2" style={{ backgroundColor: brandColor }}>
                {isSubmitting ? "Submitting..." : "Send Message"} <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </section>
      </div>
    );
  };

  const AboutPage = () => {
    const values = [
      { icon: <Timer className="h-6 w-6" />, title: "Speed & Agility", desc: "We provide solution every step of, Turning ideas into action efficiently, Adapting quickly to change and uncertainty, We provide solutions with Fast Execution, Thinking beyond fixed patterns and traditional approaches." },
      { icon: <ShieldUser className="h-6 w-6" />, title: "Respect & Responsibility", desc: "Treating everyone with fairness and empathy, Active listening, Delivering commitments on time, Being proactive instead of reactive." },
      { icon: <Handshake className="h-6 w-6" />, title: "Client Value", desc: "Delivering excellence in every interaction, services, Building relationships, not transactions, Putting client needs, goals, and success at the center of every decision." },
      { icon: <Cog className="h-6 w-6" />, title: "Constant Learning & Hard Work", desc: "Believing abilities can be developed through effort and learning, Regularly upgrading professional and personal capabilities, Maintaining consistency in effort and execution, Prioritizing outcomes over excuses." },
      { icon: <Earth className="h-6 w-6" />, title: "Vasudhaiva Kutumbakam", desc: "Understanding and valuing others' perspectives. Working together for mutual growth, We grow together because we belong together." },
    ];

    return (
      <div className="animate-in slide-in-from-bottom-4 duration-500 bg-white w-full">
        <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="relative order-2 md:order-1">
            <div className="absolute -top-10 -left-10 w-24 md:w-40 h-24 md:h-40 bg-slate-50 -z-10 rounded-full"></div>
            <img 
              src="/Building.jpg" 
              className="relative shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 rounded-sm w-full" 
              alt="Engineering Team" 
            />
            <div className="absolute -bottom-6 -right-6 bg-[#117072] p-6 md:p-8 text-white shadow-xl max-w-[150px] md:max-w-[200px]">
              <span className="text-3xl md:text-4xl font-black block">30+</span>
              <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest opacity-80">Years of Federal Service</span>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tighter mb-8 leading-tight">
              The Hi-Tech <span style={{ color: brandColor }}>Story</span>
            </h2>
            <p className="text-slate-800 leading-relaxed mb-6 text-lg md:text-xl font-semibold">
              Hi-Tech Infraspace is a trusted name in government contracting, delivering high-quality infrastructure and civil engineering works since 1996. Founded by Mr. Chandubhai Patel with a vision to contribute to public development, the company began its journey with its first contract from Rajkot Municipal Corporation. Over the years, we have grown into a reputed contractor, known for timely execution, superior workmanship, and adherence to government standards.
            </p>
            <p className="text-slate-750 leading-relaxed mb-6 text-base md:text-lg font-medium">
              We specialize in a wide range of projects, including road construction, water supply pipelines, drainage networks, building works, and civil infrastructure. With a strong foundation in technical expertise and a commitment to quality, Hi-Tech Infraspace has successfully completed numerous projects for municipal corporations, government departments, and public sector undertakings across Gujarat, Madhya Pradesh, Uttar Pradesh.
            </p>
            <p className="text-slate-700 leading-relaxed mb-6 text-sm md:text-base font-medium">
              Our team consists of experienced engineers, skilled supervisors, and a dedicated workforce who ensure that every project is executed with precision, safety, and sustainability. Backed by modern equipment and robust project management practices, we are capable of handling projects of varying scale and complexity.
            </p>
            <div id="board-of-directors" className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-100 pt-8 scroll-mt-28">
              <div className="scroll-mt-28">
                <h4 className="font-black text-slate-900 uppercase text-[10px] mb-1">Founder</h4>
                <p className="text-sm italic font-bold text-[#117072]">Mr. Chandubhai Patel</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-100 pt-8">
              <div>
                <h4 className="font-black text-slate-900 uppercase text-[10px] mb-1">CEO</h4>
                <p className="text-sm italic font-bold text-[#117072]">Mr. Jaykumar Patel</p>
              </div>
              <div id="chief-financial-officer" className="scroll-mt-28">
                <h4 className="font-black text-slate-900 uppercase text-[10px] mb-1">CFO</h4>
                <p className="text-sm italic font-bold text-[#117072]">Mr. Mitesh Patel</p>
              </div>
              <div>
                <h4 className="font-black text-slate-900 uppercase text-[10px] mb-1">Project Director</h4>
                <p className="text-sm italic font-bold text-[#117072]">Mr. Vishwas Jaiswal</p>
              </div>
              <div>
                <h4 className="font-black text-slate-900 uppercase text-[10px] mb-1">Technical Head</h4>
                <p className="text-sm italic font-bold text-[#117072]">Mr. Shubham Jaiswal</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-24 w-full">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase italic tracking-tighter">Our Operational DNA</h2>
              <div className="w-16 h-1 bg-[#117072] mx-auto mt-4"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {values.map((v, i) => (
                <ScrollReveal key={i} delay={i * 90} direction="up">
                  <div className="h-full bg-white p-6 md:p-8 border-b-4 border-transparent hover:border-[#117072] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 shadow-sm group text-center rounded-sm">
                    <div className="mb-6 p-4 bg-slate-50 rounded-full w-fit mx-auto group-hover:bg-[#117072] group-hover:text-white transition-colors" >
                      {v.icon}
                    </div>
                    <h3 className="text-base md:text-lg font-black text-slate-900 uppercase italic mb-3 tracking-tight">{v.title}</h3>
                    <p className="text-slate-500 text-[10px] md:text-xs leading-relaxed font-medium">{v.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 text-center w-full">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase italic tracking-tighter mb-14 text-center">
            Departments & Objectives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex gap-6 group">
              <div className="p-4 bg-slate-800 rounded-md text-[#117072] group-hover:bg-[#117072] group-hover:text-white transition-all h-fit">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-white text-lg md:text-xl font-black uppercase italic mb-3 tracking-tight">
                  Project / Operations Department
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Ensure timely and cost-effective execution of government works while maintaining high-quality standards and strict contract compliance.
                </p>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex gap-6 group">
              <div className="p-4 bg-slate-800 rounded-md text-[#117072] group-hover:bg-[#117072] group-hover:text-white transition-all h-fit">
                <Cpu className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-white text-lg md:text-xl font-black uppercase italic mb-3 tracking-tight">
                  Engineering / Technical Department
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Provide technical expertise for project planning, design, and execution ensuring innovation, efficiency, safety, and quality standards.
                </p>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex gap-6 group">
              <div className="p-4 bg-slate-800 rounded-md text-[#117072] group-hover:bg-[#117072] group-hover:text-white transition-all h-fit">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-white text-lg md:text-xl font-black uppercase italic mb-3 tracking-tight">
                  Safety & Compliance Department
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Enforce workplace and site safety protocols, conduct risk assessments, and ensure compliance with legal and regulatory standards.
                </p>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex gap-6 group">
              <div className="p-4 bg-slate-800 rounded-md text-[#117072] group-hover:bg-[#117072] group-hover:text-white transition-all h-fit">
                <ChartNoAxesCombined className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-white text-lg md:text-xl font-black uppercase italic mb-3 tracking-tight">
                  Business Development / Bidding Department
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Identify and secure government contracts by preparing competitive bids, building strong stakeholder relationships, and promoting company growth.
                </p>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex gap-6 group">
              <div className="p-4 bg-slate-800 rounded-md text-[#117072] group-hover:bg-[#117072] group-hover:text-white transition-all h-fit">
                <Landmark className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-white text-lg md:text-xl font-black uppercase italic mb-3 tracking-tight">
                  Finance/Accounts Department
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Manage budgets, financial planning, and project accounting while ensuring compliance with government financial regulations and audits.
                </p>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex gap-6 group">
              <div className="p-4 bg-slate-800 rounded-md text-[#117072] group-hover:bg-[#117072] group-hover:text-white transition-all h-fit">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-white text-lg md:text-xl font-black uppercase italic mb-3 tracking-tight">
                  Human Resources & Administration Department
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Recruit, train, and retain skilled manpower, maintain employee welfare, labor compliance, and ensure smooth administrative operations.
                </p>
              </div>
            </div>
         
            <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex gap-6 group">
              <div className="p-4 bg-slate-800 rounded-md text-[#117072] group-hover:bg-[#117072] group-hover:text-white transition-all h-fit">
                <PackageSearch className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-white text-lg md:text-xl font-black uppercase italic mb-3 tracking-tight">
                  Procurement/ Materials Department
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Source high-quality materials, machinery, and services at optimal costs to support project schedules and maintain vendor relationships.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-24 w-full">
         <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase italic tracking-tighter mb-12">Authorized Operational Zones</h2>
          <div className="bg-slate-900 aspect-square sm:aspect-video md:aspect-[21/9] flex items-center justify-center text-slate-500 border-4 md:border-8 border-white shadow-2xl overflow-hidden relative group rounded-sm">
            <Globe className="h-40 w-40 md:h-64 md:w-64 opacity-10 absolute animate-pulse" />
            <div className="relative z-10 p-6 md:p-10">
              <p className="text-white text-[8px] md:text-[12px] font-black uppercase tracking-[0.4em] mb-4">GOV REGISTERED</p>
              <h3 className="text-2xl md:text-4xl text-[#117072] font-black uppercase italic tracking-widest mb-4">All India Division</h3>
              <p className="text-slate-400 max-w-lg mx-auto text-[10px] md:text-sm">Full operational authority in all 28 states, plus territories. Export control compliant for select allied international projects.</p>
            </div>
          </div>
          </div>
        </section>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-slate-200 w-full">
      <Navbar />
      <main className="w-full pt-20">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'projects' && (
          <ProjectsPage
            setSelectedProject={setSelectedProject}
            setCurrentPage={setCurrentPage}
          />
        )}
        {currentPage === 'services' && <ServicesPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'board-of-directors' && (
          <BoardOfDirectors setCurrentPage={setCurrentPage} brandColor={brandColor} />
        )}
        {currentPage === 'cfo' && <Cfo setCurrentPage={setCurrentPage} />}
        {currentPage === 'ceo' && <Ceo setCurrentPage={setCurrentPage} />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'projectDetails' && (
          <ProjectDetailsPage
            project={selectedProject}
            setCurrentPage={setCurrentPage}
          />
        )}
      </main>
      <Footer />

      {/* Floating Bottom Quick-Action Pill Dock */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-3 py-2 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-[0_12px_30px_rgba(15,23,42,0.16)]">
        <button
          onClick={() => setCurrentPage('projects')}
          className="quick-action-dock-button px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-widest text-slate-600 hover:text-[#117072] hover:bg-teal-50 transition-colors"
        >
          Projects
        </button>
        <button
          onClick={() => setCurrentPage('services')}
          className="quick-action-dock-button px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-white/10 transition-colors hidden sm:inline-block"
        >
          Services
        </button>
        <button
          onClick={() => setCurrentPage('contact')}
          className="quick-action-dock-button px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-teal-50 transition-colors hidden md:inline-block"
        >
          Contact
        </button>
        <button
          onClick={() => setIsAiOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-widest text-white shadow-md hover:brightness-110 transition-all"
          style={{ backgroundColor: brandColor }}
        >
          <Sparkles className="h-3.5 w-3.5" /> AI Consultant
        </button>
      </div>

      {/* --- AI Chat Overlay --- */}
      {isAiOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:justify-end p-0 sm:p-6 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full sm:max-w-lg bg-white shadow-2xl h-full sm:h-[600px] flex flex-col animate-in slide-in-from-bottom sm:slide-in-from-right duration-300 sm:rounded-sm overflow-hidden">
            <div className="p-4 md:p-6 text-white flex justify-between items-center shrink-0" style={{ backgroundColor: brandColor }}>
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 md:h-6 md:w-6" />
                <div>
                  <h3 className="text-sm md:text-base font-black uppercase italic tracking-tighter">AI Portal</h3>
                  <p className="text-[8px] md:text-[9px] opacity-70 font-bold uppercase">v2.5 Consultant</p>
                </div>
              </div>
              <button onClick={() => setIsAiOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-grow overflow-y-auto p-4 md:p-6 space-y-4 bg-slate-50">
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 md:p-4 text-xs md:text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-[#117072] text-white rounded-l-lg rounded-tr-lg shadow-md' 
                      : 'bg-white border border-slate-200 text-slate-700 rounded-r-lg rounded-tl-lg shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {aiLoading && activeInsight === null && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 p-4 rounded-r-lg rounded-tl-lg shadow-sm">
                    <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleChatSubmit} className="p-4 border-t border-slate-200 bg-white flex gap-2 shrink-0">
              <input 
                type="text" 
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Ask about compliance..." 
                className="flex-grow p-3 text-sm bg-slate-50 border border-slate-200 focus:border-[#117072] outline-none rounded-sm"
              />
              <button 
                type="submit" 
                className="p-3 text-white transition-all active:scale-90 rounded-sm"
                style={{ backgroundColor: brandColor }}
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
