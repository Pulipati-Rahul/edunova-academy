"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  Clock,
  User,
  Award,
  ChevronDown,
  Check,
  MapPin,
  Phone,
  Mail,
  Shield,
  Layers,
  Cpu,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  ArrowRight,
  TrendingUp,
  Atom,
  PenTool,
  Lock,
  Cloud,
  LineChart,
  Megaphone,
  Calendar,
  Building,
  Target,
  Sparkles,
  Play
} from "lucide-react";

// Components
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import AnimatedCounter from "@/components/AnimatedCounter";

// Core Data Structures
const courses = [
  {
    id: 1,
    title: "Full-Stack Web Development Masterclass",
    duration: "12 Weeks",
    instructor: "Dr. Angela Yu",
    level: "Beginner to Advanced",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600",
    category: "Web Development",
    icon: Atom,
    spotsLeft: 4,
    description: "Master Javascript, React, Node.js, and modern cloud databases to build scalable SaaS applications."
  },
  {
    id: 2,
    title: "Deep Learning & Generative AI Systems",
    duration: "16 Weeks",
    instructor: "Dr. Yann LeCun",
    level: "Advanced",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=600",
    category: "Artificial Intelligence",
    icon: Cpu,
    spotsLeft: 2,
    description: "Train transformer models, write neural networks from scratch, and integrate LLMs into software."
  },
  {
    id: 3,
    title: "Data Science & Applied Machine Learning",
    duration: "14 Weeks",
    instructor: "Prof. Andrew Ng",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600",
    category: "Data Science",
    icon: LineChart,
    spotsLeft: 7,
    description: "Harness Python, Pandas, and Scikit-Learn to mine complex datasets and deploy predictive algorithms."
  },
  {
    id: 4,
    title: "UX/UI Design: Human-Centered Interfaces",
    duration: "10 Weeks",
    instructor: "Sarah Drasner",
    level: "Beginner to Intermediate",
    image: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?auto=format&fit=crop&q=80&w=600",
    category: "UI/UX Design",
    icon: PenTool,
    spotsLeft: 5,
    description: "Learn advanced Figma components, wireframing rules, heuristic audits, and custom animation design."
  },
  {
    id: 5,
    title: "Digital Marketing & Growth Strategies",
    duration: "8 Weeks",
    instructor: "Neil Patel",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
    category: "Digital Marketing",
    icon: Megaphone,
    spotsLeft: 9,
    description: "Accelerate organic and paid traffic through technical SEO, social media funnels, and CPC management."
  },
  {
    id: 6,
    title: "Advanced Ethical Hacking & Cyber Defense",
    duration: "12 Weeks",
    instructor: "Kevin Mitnick",
    level: "Advanced",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600",
    category: "Cyber Security",
    icon: Lock,
    spotsLeft: 3,
    description: "Audit security boundaries, execute penetration testing, and write defense strategies against payloads."
  },
  {
    id: 7,
    title: "Cloud Architecture (AWS, Azure & DevOps)",
    duration: "10 Weeks",
    instructor: "Dr. Werner Vogels",
    level: "Intermediate to Advanced",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600",
    category: "Cloud Computing",
    icon: Cloud,
    spotsLeft: 6,
    description: "Deploy highly redundant systems, configure Docker/Kubernetes clusters, and implement CI/CD pipelines."
  },
  {
    id: 8,
    title: "Strategic Business Intelligence & Analytics",
    duration: "8 Weeks",
    instructor: "Sheryl Sandberg",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=600",
    category: "Business Analytics",
    icon: TrendingUp,
    spotsLeft: 8,
    description: "Evaluate complex organizational trends using Tableau, Excel analysis, and SQL query modeling."
  }
];

const timelineEvents = [
  {
    year: "2016",
    title: "Founding Principle",
    description: "EduNova Academy was established in Boston, MA, with a cohort of 50 students and a vision to bridge the gap between academia and industry requirements."
  },
  {
    year: "2019",
    title: "Going Global",
    description: "Launched our remote LMS learning systems, reaching students across 45 countries with live interactive seminars and workshops."
  },
  {
    year: "2021",
    title: "State-of-the-Art Labs",
    description: "Inaugurated our modern simulation labs, offering physical and virtual sandboxes for cloud architecture and robotic modeling."
  },
  {
    year: "2024",
    title: "Career Milestones",
    description: "Surpassed over 10,000 active alumni globally, with graduates secure in technical roles at Apple, Google, Microsoft, and McKinsey."
  },
  {
    year: "2026",
    title: "Adaptive Learning Integration",
    description: "Implemented custom AI-driven curriculum mapping, adapting technical syllabus components dynamically based on real-time feedback loops."
  }
];

const features = [
  {
    icon: Award,
    title: "Certified Faculty",
    description: "Learn directly from distinguished researchers, former Fortune 500 tech leads, and Harvard/MIT alumni."
  },
  {
    icon: Layers,
    title: "Industry Curriculum",
    description: "Co-authored by industry advisors to reflect current market demands and live corporate coding conditions."
  },
  {
    icon: Briefcase,
    title: "Career Support",
    description: "Get personalized 1-on-1 resume reviews, mock interviews, and access to exclusive hiring pipelines."
  },
  {
    icon: Clock,
    title: "Flexible Learning",
    description: "Optimize your weekly routine with hybrid options, recorded labs, and weekend interactive office hours."
  },
  {
    icon: TrendingUp,
    title: "Placement Assistance",
    description: "Leverage our database of 350+ partner companies, achieving a consistent 96.4% hire rate within 6 months."
  },
  {
    icon: Shield,
    title: "Modern Labs",
    description: "Gain hands-on environment training in virtual sandboxes, cyber audit ranges, and AWS/GCP cloud environments."
  }
];

const facultyMembers = [
  {
    name: "Dr. Evelyn Carter",
    specialization: "Artificial Intelligence & Robotics",
    experience: "12+ Years Experience",
    education: "Ph.D. in Computer Science (MIT), former Google Brain Scientist",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Prof. Marcus Vance",
    specialization: "Web Engineering & Distributed Systems",
    experience: "15+ Years Experience",
    education: "M.S. in Software Engineering (Stanford), Ex-Netflix Tech Lead",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Dr. Clara Thorne",
    specialization: "Human-Computer Interaction & UX Research",
    experience: "10+ Years Experience",
    education: "Ph.D. in Design & Arts (Carnegie Mellon), former Apple UX Lead",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Dr. Liam Sterling",
    specialization: "Cyber Security & Systems Cryptography",
    experience: "8+ Years Experience",
    education: "Ph.D. in Mathematics (Harvard), former NSA Threat Analyst",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400"
  }
];

const testimonials = [
  {
    quote: "EduNova Academy completely shifted my career trajectory. The Cloud Architecture curriculum was intense and highly practical. I had three job offers before graduating.",
    author: "Samantha K. Reed",
    role: "Cloud Architect at AWS",
    cohort: "Cohort of '25",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "The professors here don't just teach theory; they show you how things are run inside top engineering teams. The AI labs were phenomenal.",
    author: "Vikram R. Patel",
    role: "ML Engineer at Microsoft",
    cohort: "Cohort of '24",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "EduNova's placement program is the real deal. They revamped my resume, coached me through technical rounds, and introduced me to hiring partners directly.",
    author: "Elena G. Rostova",
    role: "UI/UX Designer at Figma",
    cohort: "Cohort of '25",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
  }
];

const faqs = [
  {
    question: "What are the eligibility requirements for admission?",
    answer: "Admissions vary by course. While our Web Development and Digital Marketing courses have no technical prerequisites, advanced courses like Artificial Intelligence and Cyber Security require basic knowledge of programming (Python/C) and statistics."
  },
  {
    question: "Do you offer scholarships or flexible payment plans?",
    answer: "Yes, we offer merit-based scholarships up to 40% of the tuition, as well as interest-free monthly installment plans. You can consult our admissions advisors for custom packages."
  },
  {
    question: "What is the hybrid and online learning attendance model?",
    answer: "All courses offer live, interactive lecture streams. To satisfy graduation standards, online students must participate in at least 70% of live classes or complete equivalent asynchronous laboratory sandboxes."
  },
  {
    question: "Is there a job placement guarantee?",
    answer: "We offer career consulting, internship connections, and resume building to all cohorts. Our 'Career Plus' package features a structured money-back placement agreement if you aren't hired within 180 days of graduation."
  },
  {
    question: "How long do I maintain access to the course content?",
    answer: "Graduates receive lifetime access to all lectures, laboratory exercises, and cohort discussion channels, including future updates to the curriculum."
  }
];

export default function Home() {
  const [loading, setLoading] = useState(true);

  // Courses Filtering State
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Timeline Event State
  const [activeTimelineIdx, setActiveTimelineIdx] = useState(0);

  // Testimonial Carousel State
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  // Pricing duration state
  const [billingCycle, setBillingCycle] = useState("monthly"); // monthly or annual

  // FAQ open states (individual toggle)
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]); // default open first one

  // Admission form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const categories = ["All", "Web Development", "Artificial Intelligence", "Data Science", "UI/UX Design", "Cyber Security", "Cloud Computing", "Business Analytics"];

  const filteredCourses = selectedCategory === "All"
    ? courses
    : courses.filter(course => course.category === selectedCategory);

  const toggleFaq = (index: number) => {
    if (openFaqs.includes(index)) {
      setOpenFaqs(openFaqs.filter(idx => idx !== index));
    } else {
      setOpenFaqs([...openFaqs, index]);
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Full name is required.";
    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email.";
    }
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required.";
    } else if (!/^\+?[0-9\s-]{8,15}$/.test(formData.phone)) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (!formData.course) errors.course = "Please select a target course.";
    if (!formData.message.trim()) errors.message = "Please tell us briefly about your career goals.";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      // Scroll to first error
      const firstError = Object.keys(errors)[0];
      const element = document.getElementsByName(firstError)[0];
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    setFormSubmitted(true);
    // Mock clearing form after time
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        course: "",
        message: ""
      });
    }, 8000);
  };

  const handleEnrollClick = (courseTitle: string) => {
    setFormData(prev => ({ ...prev, course: courseTitle }));
    const admissionSec = document.getElementById("admission");
    if (admissionSec) {
      admissionSec.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="flex flex-col min-h-screen selection:bg-indigo-500 selection:text-white">
      {/* Navigation */}
      <Navbar />

      <main className="flex-grow pt-16">
        {/* ================= HERO SECTION ================= */}
        <section id="hero" className="relative overflow-hidden bg-slate-50 bg-grid-pattern border-b border-slate-200/50 pt-20 pb-20 lg:pt-32 lg:pb-32">
          {/* Radial abstract background mesh */}
          <div className="absolute top-0 right-0 -z-10 w-full h-[85vh] bg-radial from-indigo-100/50 via-slate-50/10 to-slate-50" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column Content */}
              <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-primary font-semibold text-xs tracking-wider uppercase"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Enrolling for Fall Cohort 2026</span>
                </motion.div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-slate-900 leading-[1.15]">
                  Empowering Tomorrow's <br className="hidden sm:inline" />
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-extrabold">
                    Leaders & Innovators
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  EduNova Academy delivers premium, industry-certified education designed for developers, designers, and growth professionals seeking unmatched career growth.
                </p>

                {/* Call To Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <a
                    href="#courses"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-primary hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Explore Courses
                  </a>
                  <a
                    href="#admission"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/80 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Enroll Now
                  </a>
                </div>

                {/* Student Statistics */}
                <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200/80 max-w-md mx-auto lg:mx-0">
                  <div className="text-center lg:text-left">
                    <p className="text-2xl sm:text-3xl font-extrabold text-primary">
                      <AnimatedCounter value={12} suffix="K+" />
                    </p>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Alumni</p>
                  </div>
                  <div className="text-center lg:text-left">
                    <p className="text-2xl sm:text-3xl font-extrabold text-primary">
                      <AnimatedCounter value={96} suffix=".4%" />
                    </p>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Hire Rate</p>
                  </div>
                  <div className="text-center lg:text-left">
                    <p className="text-2xl sm:text-3xl font-extrabold text-primary">
                      <AnimatedCounter value={350} suffix="+" />
                    </p>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Hiring Partners</p>
                  </div>
                </div>
              </div>

              {/* Right Column Graphic */}
              <div className="lg:col-span-6 relative flex justify-center items-center">
                {/* Visual Background Accent shape */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/10 blur-3xl rounded-full -z-10" />

                {/* Main Campus Image in Glass Frame */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="relative max-w-md w-full rounded-2xl border border-slate-200 bg-white/60 backdrop-blur-sm p-3 shadow-2xl"
                >
                  <div className="relative aspect-video rounded-xl overflow-hidden shadow-inner">
                    <Image
                      src="/hero-illustration.jpg"
                      alt="EduNova Academy Campus Illustration"
                      fill
                      priority
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      sizes="(max-w-768px) 100vw, 500px"
                    />
                    <div className="absolute inset-0 bg-slate-900/10" />
                  </div>
                </motion.div>

                {/* Floating Achievement Cards */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="absolute -top-6 right-2 sm:right-6 bg-white/90 backdrop-blur-sm px-4 py-3 rounded-xl border border-slate-200 shadow-lg flex items-center space-x-3"
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 leading-tight">Ivy-League Standard</p>
                    <p className="text-[10px] text-slate-500 font-semibold">100% Certified Syllabus</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="absolute -bottom-6 left-2 sm:left-6 bg-white/90 backdrop-blur-sm px-4 py-3 rounded-xl border border-slate-200 shadow-lg flex items-center space-x-3"
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 leading-tight">$85K Avg. Starting Salary</p>
                    <p className="text-[10px] text-slate-500 font-semibold">Cohort 2025 Analytics</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ABOUT ACADEMY SECTION ================= */}
        <section id="about" className="py-20 bg-white border-y border-slate-100 bg-grid-pattern relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header info */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-3">About Academy</h2>
              <p className="text-3xl sm:text-4xl font-serif tracking-tight text-slate-900">
                Pioneering Professional Excellence
              </p>
              <div className="h-1 w-12 bg-primary mx-auto mt-4 rounded-full" />
            </div>

            {/* Grid details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 relative z-10">
              {/* Mission */}
              <div className="bg-white/80 backdrop-blur-xs p-8 rounded-2xl border border-slate-200 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-indigo-50 text-primary flex items-center justify-center rounded-xl mb-5">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-950 mb-3">Our Mission</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To provide highly immersive, practice-oriented training structures that empower software engineers, UI specialists, and data architects to build scalable systems.
                </p>
              </div>

              {/* Vision */}
              <div className="bg-white/80 backdrop-blur-xs p-8 rounded-2xl border border-slate-200 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl mb-5">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-950 mb-3">Our Vision</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To establish EduNova as a global academic benchmark, blending computer science research with industrial application modules to create a borderless network of developers.
                </p>
              </div>

              {/* Achievements summary */}
              <div className="bg-white/80 backdrop-blur-xs p-8 rounded-2xl border border-slate-200 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-amber-50 text-amber-600 flex items-center justify-center rounded-xl mb-5">
                  <Building className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-950 mb-3">Our Heritage</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Founded in Boston, MA, we operate a hybrid framework that links international student nodes with industry leaders, ensuring mentorship, modern research, and job readiness.
                </p>
              </div>
            </div>

            {/* Interactive Timeline */}
            <div className="mt-20">
              <h3 className="text-xl font-bold text-slate-900 text-center mb-10">Academy History & Milestones</h3>
              
              {/* Timeline Horizontal Line / Year buttons */}
              <div className="relative flex justify-between items-center max-w-4xl mx-auto mb-10 px-4">
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 -z-10" />
                {timelineEvents.map((event, index) => (
                  <button
                    key={event.year}
                    onClick={() => setActiveTimelineIdx(index)}
                    className={`relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-all duration-300 focus:outline-none ${
                      activeTimelineIdx === index
                        ? "bg-primary border-primary text-white scale-110 shadow-lg shadow-indigo-600/20"
                        : "bg-white border-slate-200 text-slate-500 hover:border-slate-400 hover:text-slate-700"
                    }`}
                  >
                    {event.year}
                  </button>
                ))}
              </div>

              {/* Active Milestone Card */}
              <div className="max-w-2xl mx-auto">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTimelineIdx}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 text-center"
                  >
                    <span className="text-xs font-bold text-primary bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider">
                      Year {timelineEvents[activeTimelineIdx].year}
                    </span>
                    <h4 className="text-xl font-bold text-slate-900 mt-4 mb-3">
                      {timelineEvents[activeTimelineIdx].title}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
                      {timelineEvents[activeTimelineIdx].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ================= POPULAR COURSES SECTION ================= */}
        <section id="courses" className="py-20 bg-slate-50 bg-grid-pattern relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header info */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div className="max-w-xl text-center md:text-left mb-6 md:mb-0">
                <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-3">Popular Courses</h2>
                <h3 className="text-3xl font-serif tracking-tight text-slate-900">
                  Acquire High-Demand Capabilities
                </h3>
                <p className="text-sm text-slate-500 mt-2">
                  Our professional programs are designed to take you from foundational basics to expert mastery.
                </p>
              </div>

              {/* Dynamic Filter Tabs */}
              <div className="flex flex-wrap justify-center gap-2">
                {["All", "Web Development", "Artificial Intelligence", "UI/UX Design", "Cyber Security"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat === "All" ? "All" : cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      (selectedCategory === cat || (selectedCategory === "All" && cat === "All"))
                        ? "bg-primary border-primary text-white shadow-sm shadow-indigo-600/10"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Courses Grid */}
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredCourses.map((course) => {
                  const CourseIcon = course.icon;
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      key={course.id}
                      className="group bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-xl hover:border-slate-300 transition-all duration-300"
                    >
                      {/* Image Header with Badge */}
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={course.image}
                          alt={course.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-w-768px) 100vw, 400px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                        
                        {/* Course Category Badge */}
                        <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs text-[10px] font-bold text-slate-800 px-2.5 py-1 rounded-lg border border-slate-200 shadow-sm">
                          {course.category}
                        </span>

                        {/* Spots Left Alert */}
                        {course.spotsLeft <= 4 && (
                          <span className="absolute top-4 right-4 bg-amber-500 text-white text-[9px] font-extrabold px-2.5 py-1 rounded-lg uppercase tracking-wider animate-pulse">
                            Only {course.spotsLeft} Seats Left
                          </span>
                        )}
                      </div>

                      {/* Card Content */}
                      <div className="p-6 flex-grow flex flex-col space-y-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-primary flex items-center justify-center">
                            <CourseIcon className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-semibold text-slate-500">{course.level}</span>
                        </div>

                        <h4 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors leading-snug">
                          {course.title}
                        </h4>

                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                          {course.description}
                        </p>

                        <div className="grid grid-cols-2 gap-4 py-3 border-t border-slate-100 text-xs text-slate-500 font-semibold">
                          <div className="flex items-center">
                            <Clock className="w-3.5 h-3.5 text-slate-400 mr-1.5" />
                            <span>{course.duration}</span>
                          </div>
                          <div className="flex items-center">
                            <User className="w-3.5 h-3.5 text-slate-400 mr-1.5" />
                            <span>{course.instructor}</span>
                          </div>
                        </div>

                        {/* Enroll Button */}
                        <div className="pt-2 mt-auto">
                          <button
                            onClick={() => handleEnrollClick(course.title)}
                            className="w-full inline-flex items-center justify-center py-2.5 rounded-xl text-xs font-semibold border border-primary text-primary bg-white hover:bg-primary hover:text-white transition-all group-hover:shadow-md"
                          >
                            <span>Enroll in Course</span>
                            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* ================= WHY CHOOSE US SECTION ================= */}
        <section id="why-us" className="py-20 bg-white bg-grid-pattern border-b border-slate-100 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-3">Why Choose Us</h2>
              <p className="text-3xl sm:text-4xl font-serif tracking-tight text-slate-900">
                Designed to Accelerate Your Career
              </p>
              <p className="text-sm text-slate-500 mt-2 max-w-lg mx-auto">
                Discover why thousands of technical practitioners select EduNova Academy for their skills upgrade and corporate transitions.
              </p>
              <div className="h-1 w-12 bg-primary mx-auto mt-4 rounded-full" />
            </div>

            {/* Grid Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, idx) => {
                const FeatureIcon = feature.icon;
                return (
                  <div
                    key={idx}
                    className="p-8 rounded-2xl bg-slate-50 border border-slate-200/50 hover:border-slate-300 transition-all flex flex-col space-y-4 hover:shadow-md"
                  >
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 text-primary flex items-center justify-center">
                      <FeatureIcon className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900">{feature.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= FACULTY SECTION ================= */}
        <section id="faculty" className="py-20 bg-slate-50 bg-grid-pattern border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-3">Academy Faculty</h2>
              <p className="text-3xl sm:text-4xl font-serif tracking-tight text-slate-900">
                Mentorship from Global Experts
              </p>
              <p className="text-sm text-slate-500 mt-2 max-w-lg mx-auto">
                Study under standard-defining researchers, senior computer scientists, and leading interface designers.
              </p>
              <div className="h-1 w-12 bg-primary mx-auto mt-4 rounded-full" />
            </div>

            {/* Faculty Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {facultyMembers.map((faculty, idx) => (
                <div
                  key={idx}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col hover:shadow-lg transition-all duration-300"
                >
                  {/* Portrait photo */}
                  <div className="relative h-64 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={faculty.image}
                      alt={faculty.name}
                      fill
                      className="object-cover group-hover:scale-102 transition-transform duration-500"
                      sizes="(max-w-768px) 100vw, 250px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                  </div>

                  {/* Body details */}
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div className="space-y-2">
                      <h4 className="font-extrabold text-slate-900 text-base">{faculty.name}</h4>
                      <p className="text-xs font-bold text-primary">{faculty.specialization}</p>
                      <p className="text-xs text-slate-600 font-medium leading-relaxed">
                        {faculty.education}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                        {faculty.experience}
                      </span>
                      <div className="flex space-x-2.5">
                        <a href="#" className="text-xs font-semibold text-slate-400 hover:text-primary transition-colors">LinkedIn</a>
                        <span className="text-slate-200">|</span>
                        <a href="#" className="text-xs font-semibold text-slate-400 hover:text-primary transition-colors">Scholar</a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= STUDENT SUCCESS SECTION ================= */}
        <section id="success" className="py-20 bg-white bg-grid-pattern relative border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-3">Student Success</h2>
              <p className="text-3xl sm:text-4xl font-serif tracking-tight text-slate-900">
                Our Alumni Make Global Impact
              </p>
              <div className="h-1 w-12 bg-primary mx-auto mt-4 rounded-full" />
            </div>

            {/* Success Statistics Counter Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16 max-w-4xl mx-auto">
              <div className="bg-slate-50 border border-slate-200/50 p-6 rounded-2xl text-center">
                <span className="block text-3xl sm:text-4xl font-extrabold text-primary mb-1">
                  <AnimatedCounter value={96} suffix=".4%" />
                </span>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Job Placement Rate</span>
              </div>
              <div className="bg-slate-50 border border-slate-200/50 p-6 rounded-2xl text-center">
                <span className="block text-3xl sm:text-4xl font-extrabold text-primary mb-1">
                  <AnimatedCounter value={42} suffix="%" />
                </span>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Avg. Salary Increase</span>
              </div>
              <div className="bg-slate-50 border border-slate-200/50 p-6 rounded-2xl text-center">
                <span className="block text-3xl sm:text-4xl font-extrabold text-primary mb-1">
                  <AnimatedCounter value={45} suffix="+" />
                </span>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Alumni Awards</span>
              </div>
              <div className="bg-slate-50 border border-slate-200/50 p-6 rounded-2xl text-center">
                <span className="block text-3xl sm:text-4xl font-extrabold text-primary mb-1">
                  <AnimatedCounter value={100} suffix="%" />
                </span>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Syllabus Alignment</span>
              </div>
            </div>

            {/* Testimonials Slideshow */}
            <div className="max-w-3xl mx-auto bg-slate-50 border border-slate-200/80 rounded-2xl p-8 shadow-sm relative overflow-hidden">
              <div className="absolute top-6 left-6 text-6xl font-serif text-slate-200 pointer-events-none select-none">“</div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonialIdx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6 relative z-10"
                >
                  <p className="text-sm sm:text-base text-slate-700 italic leading-relaxed">
                    {testimonials[activeTestimonialIdx].quote}
                  </p>

                  <div className="flex items-center space-x-4">
                    <Image
                      src={testimonials[activeTestimonialIdx].avatar}
                      alt={testimonials[activeTestimonialIdx].author}
                      width={48}
                      height={48}
                      className="rounded-full object-cover border border-slate-200"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {testimonials[activeTestimonialIdx].author}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {testimonials[activeTestimonialIdx].role} • <span className="font-semibold text-primary">{testimonials[activeTestimonialIdx].cohort}</span>
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Carousel navigation controls */}
              <div className="flex justify-end space-x-2 mt-6">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonialIdx(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      activeTestimonialIdx === index
                        ? "bg-primary w-6"
                        : "bg-slate-300 hover:bg-slate-400"
                    }`}
                    aria-label={`Slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= PRICING SECTION ================= */}
        <section id="pricing" className="py-20 bg-slate-50 bg-grid-pattern border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-3">Academic Tuition</h2>
              <p className="text-3xl sm:text-4xl font-serif tracking-tight text-slate-900">
                Invest in Your Career Future
              </p>
              <p className="text-sm text-slate-500 mt-2">
                Flexible structures designed for individual learners, transition cohorts, and active developers.
              </p>

              {/* Switch */}
              <div className="inline-flex items-center justify-center bg-white p-1 rounded-xl border border-slate-200 shadow-inner mt-8">
                <button
                  onClick={() => setBillingCycle("monthly")}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    billingCycle === "monthly"
                      ? "bg-primary text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Monthly Payment
                </button>
                <button
                  onClick={() => setBillingCycle("annual")}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                    billingCycle === "annual"
                      ? "bg-primary text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <span>Annual Billing</span>
                  <span className="bg-amber-100 text-amber-700 text-[9px] font-extrabold px-1.5 py-0.5 rounded-md uppercase">
                    Save 20%
                  </span>
                </button>
              </div>
            </div>

            {/* Pricing Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
              
              {/* Plan 1: Beginner */}
              <div className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col justify-between shadow-sm hover:border-slate-300 transition-all">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Beginner Tier</h3>
                    <p className="text-xs text-slate-500 mt-1">Excellent for exploring tech transitions.</p>
                  </div>
                  
                  <div className="flex items-baseline">
                    <span className="text-4xl font-extrabold text-slate-900">
                      ${billingCycle === "monthly" ? "99" : "79"}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 ml-1">/ month</span>
                  </div>

                  <hr className="border-slate-100" />

                  <ul className="space-y-3.5 text-xs text-slate-600">
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Access to 3 Foundational Courses</span>
                    </li>
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Monthly Virtual Office Hours</span>
                    </li>
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Community Discord Support Channels</span>
                    </li>
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Digital Certificate of Enrollment</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-8">
                  <a
                    href="#admission"
                    className="w-full inline-flex items-center justify-center py-3 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all"
                  >
                    Select Plan
                  </a>
                </div>
              </div>

              {/* Plan 2: Professional (Highlighted) */}
              <div className="bg-white rounded-2xl border-2 border-primary p-8 flex flex-col justify-between shadow-xl relative hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ring-4 ring-indigo-500/10">
                {/* Popular Badge */}
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-primary text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular Plan
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Professional Tier</h3>
                    <p className="text-xs text-slate-500 mt-1">Syllabus suited for professional development.</p>
                  </div>
                  
                  <div className="flex items-baseline">
                    <span className="text-4xl font-extrabold text-slate-900">
                      ${billingCycle === "monthly" ? "199" : "159"}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 ml-1">/ month</span>
                  </div>

                  <hr className="border-slate-100" />

                  <ul className="space-y-3.5 text-xs text-slate-600">
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className="font-bold">Access to All 8 Premium Courses</span>
                    </li>
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Weekly Live Interactive Laboratories</span>
                    </li>
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>1-on-1 Faculty Mentorship Match</span>
                    </li>
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Resume Building & Mock Technical Rounds</span>
                    </li>
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Official Credentials with Verification Link</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-8">
                  <a
                    href="#admission"
                    className="w-full inline-flex items-center justify-center py-3 rounded-xl text-xs font-bold text-white bg-primary hover:bg-indigo-700 shadow-md shadow-indigo-600/10 transition-all"
                  >
                    Select Plan
                  </a>
                </div>
              </div>

              {/* Plan 3: Career Plus */}
              <div className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col justify-between shadow-sm hover:border-slate-300 transition-all">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Career Plus Tier</h3>
                    <p className="text-xs text-slate-500 mt-1">Suited for placement acceleration.</p>
                  </div>
                  
                  <div className="flex items-baseline">
                    <span className="text-4xl font-extrabold text-slate-900">
                      ${billingCycle === "monthly" ? "349" : "279"}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 ml-1">/ month</span>
                  </div>

                  <hr className="border-slate-100" />

                  <ul className="space-y-3.5 text-xs text-slate-600">
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Everything in Professional Tier</span>
                    </li>
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className="font-bold">Structured Job Placement Agreement</span>
                    </li>
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Direct Introductions to 350+ Partners</span>
                    </li>
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Dedicated Career Coach Assignment</span>
                    </li>
                    <li className="flex items-center space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>Lifetime Access to Alumni Networking Guild</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-8">
                  <a
                    href="#admission"
                    className="w-full inline-flex items-center justify-center py-3 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all"
                  >
                    Select Plan
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ================= FAQ SECTION ================= */}
        <section id="faq" className="py-20 bg-white bg-grid-pattern relative">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-3">Frequently Asked Questions</h2>
              <p className="text-3xl sm:text-4xl font-serif tracking-tight text-slate-900">
                Clear Answers to Your Inquiries
              </p>
              <div className="h-1 w-12 bg-primary mx-auto mt-4 rounded-full" />
            </div>

            {/* Accordion List */}
            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaqs.includes(index);
                return (
                  <div
                    key={index}
                    className="bg-slate-50 border border-slate-200/60 rounded-2xl overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-slate-900 text-sm sm:text-base hover:bg-slate-100/50 transition-colors focus:outline-none"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-primary" : "rotate-0"
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                        >
                          <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= ADMISSION FORM SECTION ================= */}
        <section id="admission" className="py-20 bg-slate-50 bg-grid-pattern border-t border-slate-100 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
              
              {/* Left Column Graphic & Information */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div className="space-y-6">
                  <h2 className="text-xs font-bold text-primary tracking-widest uppercase">Admission Office</h2>
                  <p className="text-3xl sm:text-4xl font-serif tracking-tight text-slate-900 leading-snug">
                    Secure Your Position in Our Next Cohort
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed max-w-md">
                    Please submit the consultation request form. An admissions counselor will schedule a 15-minute program interview to coordinate your starting plan and syllabus mapping.
                  </p>

                  <div className="space-y-4 pt-4 text-xs font-semibold text-slate-600">
                    <div className="flex items-center space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      <span>Next classes commence on August 31, 2026</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      <span>Virtual counseling reviews open Monday - Friday</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      <span>Application fees waived for Fall enrollment</span>
                    </div>
                  </div>
                </div>

                {/* Vector Image */}
                <div className="relative aspect-video max-w-sm w-full rounded-2xl overflow-hidden mt-8 border border-slate-200 p-2 bg-white/70 shadow-lg">
                  <Image
                    src="/admission-illustration.jpg"
                    alt="Online Admission Form Illustration"
                    fill
                    className="object-cover rounded-xl"
                    sizes="(max-w-768px) 100vw, 380px"
                  />
                </div>
              </div>

              {/* Right Column Form */}
              <div className="lg:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-center relative ring-4 ring-slate-100/50">
                <AnimatePresence mode="wait">
                  {!formSubmitted ? (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleFormSubmit}
                      className="space-y-5"
                    >
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Full Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleFormChange}
                          placeholder="e.g. Johnathan Doe"
                          className={`w-full px-4 py-3.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary transition-all bg-slate-50/50 focus:bg-white ${
                            formErrors.name ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:border-slate-400"
                          }`}
                        />
                        {formErrors.name && (
                          <p className="flex items-center text-xs text-red-500 mt-1.5 font-semibold">
                            <AlertCircle className="w-3.5 h-3.5 mr-1" />
                            {formErrors.name}
                          </p>
                        )}
                      </div>

                      {/* Email & Phone Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                            Email Address
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleFormChange}
                            placeholder="e.g. john@example.com"
                            className={`w-full px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary transition-all ${
                              formErrors.email ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:border-slate-400"
                            }`}
                          />
                          {formErrors.email && (
                            <p className="flex items-center text-xs text-red-500 mt-1.5 font-semibold">
                              <AlertCircle className="w-3.5 h-3.5 mr-1" />
                              {formErrors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleFormChange}
                            placeholder="e.g. +1 555-0199"
                            className={`w-full px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary transition-all ${
                              formErrors.phone ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:border-slate-400"
                            }`}
                          />
                          {formErrors.phone && (
                            <p className="flex items-center text-xs text-red-500 mt-1.5 font-semibold">
                              <AlertCircle className="w-3.5 h-3.5 mr-1" />
                              {formErrors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Course select */}
                      <div>
                        <label htmlFor="course" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Target Program
                        </label>
                        <select
                          id="course"
                          name="course"
                          value={formData.course}
                          onChange={handleFormChange}
                          className={`w-full px-4 py-3 text-sm rounded-xl bg-white border focus:outline-none focus:ring-2 focus:ring-primary transition-all ${
                            formErrors.course ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:border-slate-400"
                          }`}
                        >
                          <option value="">Select a Course...</option>
                          {courses.map((course) => (
                            <option key={course.id} value={course.title}>
                              {course.title}
                            </option>
                          ))}
                        </select>
                        {formErrors.course && (
                          <p className="flex items-center text-xs text-red-500 mt-1.5 font-semibold">
                            <AlertCircle className="w-3.5 h-3.5 mr-1" />
                            {formErrors.course}
                          </p>
                        )}
                      </div>

                      {/* Message */}
                      <div>
                        <label htmlFor="message" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Tell us about your background / goals
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleFormChange}
                          placeholder="What would you like to achieve during this course?"
                          className={`w-full px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary transition-all ${
                            formErrors.message ? "border-red-500 focus:ring-red-500" : "border-slate-200 focus:border-slate-400"
                          }`}
                        />
                        {formErrors.message && (
                          <p className="flex items-center text-xs text-red-500 mt-1.5 font-semibold">
                            <AlertCircle className="w-3.5 h-3.5 mr-1" />
                            {formErrors.message}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl text-sm font-bold text-white bg-primary hover:bg-indigo-700 shadow-md shadow-indigo-600/10 transition-all hover:scale-[1.01]"
                      >
                        Submit Admission Application
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-8 space-y-6 flex flex-col items-center justify-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-inner">
                        <Check className="w-8 h-8 stroke-[3]" />
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-slate-900">Application Submitted!</h3>
                        <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
                          Thank you, <span className="font-semibold text-slate-800">{formData.name}</span>. Our admission coordinators have received your application request for <span className="font-semibold text-primary">{formData.course}</span>.
                        </p>
                      </div>

                      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/50 w-full max-w-sm text-xs text-left space-y-2.5">
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-semibold">Appointment ID:</span>
                          <span className="font-mono text-slate-800 font-bold">#ENV-{Math.floor(100000 + Math.random() * 900000)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-semibold">Scheduled Action:</span>
                          <span className="text-slate-800 font-bold">Email Interview Invitation</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-semibold">Contact Email:</span>
                          <span className="text-slate-800 font-bold">{formData.email}</span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-400 font-semibold">
                        A verification receipt has been transmitted to your inbox.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </section>

        {/* ================= CONTACT SECTION ================= */}
        <section id="contact" className="py-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              
              {/* Details column */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <h2 className="text-xs font-bold text-primary tracking-widest uppercase mb-3">Connect With Us</h2>
                  <p className="text-3xl font-serif tracking-tight text-slate-900">
                    Visit Our Campus Coordinates
                  </p>
                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                    Have questions about curriculum formats or placement partnerships? Reach out to our campus registry directly.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-primary flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Campus Address</h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        450 Boylston Street, Back Bay, Boston, MA 02116
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Telephone Registry</h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        +1 (617) 555-0182 (Admissions Line)
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Registry Email</h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        admissions@edunova-academy.edu
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Operating Registry Hours</h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        Monday - Friday: 8:30 AM – 6:30 PM (EST)<br />
                        Saturday office audits: 9:00 AM – 1:00 PM (EST)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map embed column */}
              <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-3xl p-3 shadow-md overflow-hidden aspect-video">
                <div className="w-full h-full rounded-2xl overflow-hidden relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2948.3304523315053!2d-71.07689732389148!3d42.35038933527299!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e37a0a0df25597%3A0xe54fb693c0bc583f!2s450%20Boylston%20St%2C%20Boston%2C%20MA%2002116!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    title="EduNova Boston Campus Map"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale contrast-125 saturate-50 hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />

      {/* Back to top button */}
      <BackToTop />
    </div>
  );
}
