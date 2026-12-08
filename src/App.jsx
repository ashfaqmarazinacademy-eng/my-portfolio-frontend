import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Globe2,
  Layers3,
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  Send,
  Sparkles,
  CheckCircle2,
  BriefcaseBusiness,
  GraduationCap,
  MonitorSmartphone,
  Palette,
  Server,
  Smartphone,
} from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import SectionHeading from "./components/SectionHeading.jsx";
import Skills from "./sections/skills.jsx";
import Experience from "./sections/Experience";
import Services from "./sections/Services";
import About from "./sections/About";


const timeline = [
  {
    date: "2023 — Present",
    role: "Software Engineer",
    company: "Marazin Software Solution",
    detail:
      "Contributing to software development and building practical web application features.",
  },
  {
    date: "Internship",
    role: "Software Engineering Intern",
    company: "Marazin Software Solution",
    detail:
      "Gained hands-on experience with development workflows, collaboration, and application delivery.",
  },
  {
    date: "2023",
    role: "BEng (Hons) Software Engineering",
    company: "London Metropolitan University",
    detail:
      "Built a foundation in software engineering principles, programming, and application development.",
    education: true,
  },
];
const posts = [
  {
    category: "Frontend",
    title: "Building reusable React components",
    text: "A practical look at breaking a page into smaller, maintainable pieces.",
    read: "5 min read",
    icon: Code2,
  },
  {
    category: "CSS",
    title: "Creating responsive layouts with Tailwind",
    text: "Useful utility-first patterns for consistent layouts across screen sizes.",
    read: "4 min read",
    icon: Palette,
  },
  {
    category: "Backend",
    title: "Understanding REST API integration",
    text: "How frontend applications communicate with backend services.",
    read: "6 min read",
    icon: Database,
  },
];

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pb-24 pt-36 sm:pt-44"
    >
      <div className="soft-grid absolute inset-0 -z-20 opacity-70" />
      <div className="absolute -right-40 top-16 -z-10 h-[480px] w-[480px] rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="absolute -left-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[100px]" />
      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-4 py-2 text-sm font-medium text-violet-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />{" "}
            Available for opportunities
          </div>
          <p className="mb-4 text-lg font-medium text-slate-300">Hello, I'm</p>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.08] tracking-[-.055em] text-white sm:text-6xl xl:text-7xl">
            Mohamed <span className="gradient-text">Ashfaq</span>
          </h1>
          <h2 className="mt-5 text-xl font-semibold text-slate-200 sm:text-2xl">
            Full Stack Developer <span className="text-violet-400">·</span> Web
            Developer
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
            I build thoughtful digital experiences and practical web
            applications, combining clean frontend interfaces with reliable
            backend functionality.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:bg-violet-400"
            >
              Hire me <ArrowUpRight size={18} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 font-bold text-slate-200 transition hover:border-violet-300/50 hover:bg-white/5"
            >
              Explore services <ArrowRight size={18} />
            </a>
          </div>
          <div className="mt-10 flex items-center gap-5 text-slate-400">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition hover:text-white"
            >
              <Github />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition hover:text-white"
            >
              <Linkedin />
            </a>
            <a
              href="mailto:mohamed@gmail.com"
              aria-label="Email"
              className="transition hover:text-white"
            >
              <Mail />
            </a>
            <span className="h-px w-16 bg-slate-700" />
            <span className="text-xs tracking-[.18em]">
              LET'S BUILD SOMETHING
            </span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[390px]">
          <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-violet-500/30 to-cyan-400/10 blur-2xl" />
          <div className="glass relative rounded-[2rem] p-4">
            <div className="overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-violet-500/20 to-slate-800">
              <img
                src="/assets/img/hero_img.jpg"
                alt="Portrait of Mohamed Ashfaq"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between px-2 pb-1 pt-5">
              <div>
                <p className="font-bold text-white">Mohamed Ashfaq</p>
                <p className="mt-1 text-sm text-slate-400">Software Engineer</p>
              </div>
              <span className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-emerald-300">
                <Sparkles />
              </span>
            </div>
          </div>
          <div className="glass absolute -left-10 top-12 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex">
            <span className="rounded-xl bg-violet-400/15 p-2 text-violet-300">
              <Code2 />
            </span>
            <div>
              <p className="text-sm font-bold text-white">Clean code</p>
              <p className="text-xs text-slate-400">Built to scale</p>
            </div>
          </div>
          <div className="glass absolute -bottom-7 -right-7 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex">
            <span className="rounded-xl bg-cyan-400/15 p-2 text-cyan-300">
              <Globe2 />
            </span>
            <div>
              <p className="text-sm font-bold text-white">User focused</p>
              <p className="text-xs text-slate-400">Every detail matters</p>
            </div>
          </div>
        </div>
      </div>
      <a
        href="#about"
        className="section-shell mt-20 flex items-center gap-3 text-xs font-bold tracking-[.2em] text-slate-500 hover:text-violet-300"
      >
        <ArrowDown size={16} /> SCROLL TO EXPLORE
      </a>
    </section>
  );
}

function Blog() {
  return (
    <section id="blog" className="border-y border-white/5 bg-[#0e1528] py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Notes & ideas"
          title="Latest from the blog"
          description="Topics I enjoy learning about and sharing with the developer community."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {posts.map(({ category, title, text, read, icon: Icon }) => (
            <article
              key={title}
              className="glass overflow-hidden rounded-2xl transition hover:-translate-y-1"
            >
              <div className="grid h-44 place-items-center bg-gradient-to-br from-violet-500/20 via-indigo-500/10 to-cyan-500/10">
                <Icon size={52} strokeWidth={1.2} className="text-violet-300" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-violet-300">
                  <span>{category}</span>
                  <span className="text-slate-500">{read}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-300">
                  Article coming soon <ArrowRight size={15} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(
      `From: ${data.get("name")} (${data.get("email")})\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:mohamed@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }
  return (
    <section id="contact" className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Have a project in mind?"
          title="Let's build something great"
          description="Have a question, an idea, or an opportunity? Send me a message and let's start a conversation."
        />
        <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
          <div className="space-y-4">
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <span className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                  <Mail />
                </span>
                <div>
                  <p className="text-sm text-slate-400">Email me</p>
                  <a
                    href="mailto:mohamed@gmail.com"
                    className="mt-1 font-semibold text-white hover:text-violet-300"
                  >
                    mohamed@gmail.com
                  </a>
                </div>
              </div>
            </div>
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <span className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                  <MapPin />
                </span>
                <div>
                  <p className="text-sm text-slate-400">Location</p>
                  <p className="mt-1 font-semibold text-white">Sri Lanka</p>
                </div>
              </div>
            </div>
            <div className="glass rounded-2xl p-6">
              <p className="font-bold text-white">Connect with me</p>
              <div className="mt-4 flex gap-3">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-white/10 p-3 text-slate-300 hover:border-violet-400/40 hover:text-white"
                >
                  <Github />
                </a>
                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-white/10 p-3 text-slate-300 hover:border-violet-400/40 hover:text-white"
                >
                  <Linkedin />
                </a>
              </div>
            </div>
          </div>
          <form
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-slate-300">
                Your name
                <input
                  required
                  name="name"
                  placeholder="Enter your name"
                  className="rounded-xl border border-white/10 bg-[#0b1020] px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-violet-400"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-300">
                Email address
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="rounded-xl border border-white/10 bg-[#0b1020] px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-violet-400"
                />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm font-semibold text-slate-300">
              Subject
              <input
                required
                name="subject"
                placeholder="How can I help?"
                className="rounded-xl border border-white/10 bg-[#0b1020] px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-violet-400"
              />
            </label>
            <label className="mt-5 grid gap-2 text-sm font-semibold text-slate-300">
              Message
              <textarea
                required
                name="message"
                rows="5"
                placeholder="Tell me a little about your project..."
                className="resize-y rounded-xl border border-white/10 bg-[#0b1020] px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-violet-400"
              />
            </label>
            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-violet-500 px-6 py-3 font-bold text-white transition hover:bg-violet-400"
            >
              Send message <Send size={16} />
            </button>
            {sent && (
              <p
                role="status"
                className="mt-4 flex items-center gap-2 text-sm text-emerald-300"
              >
                <CheckCircle2 size={16} /> Your email app should open with your
                message ready to send.
              </p>
            )}
            <p className="mt-3 text-xs leading-5 text-slate-500">
              This form opens your default email application; it does not send
              or store messages on a server.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080d19] py-8">
      <div className="section-shell flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <a href="#home" className="text-lg font-black text-white">
          Ashfaq<span className="text-violet-400">.</span>
        </a>
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Mohamed Ashfaq. All rights reserved.
        </p>
        <a
          href="#home"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-violet-300"
        >
          Back to top <ArrowUpRight size={15} />
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Services />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
