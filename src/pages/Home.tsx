import { Link } from "react-router";
import {
  ArrowRight,
  BarChart3,
  Check,
  ClipboardList,
  LockKeyhole,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import cloudBackground from "../assets/cloud-background.png";
import dashboardPreview from "../assets/dashboard-preview.png";

const features = [
  { icon: Users, title: "User Management", text: "Create, update, search, and manage users from one centralized dashboard." },
  { icon: ShieldCheck, title: "Roles & Permissions", text: "Organize access with different roles and control exactly what each user can do." },
  { icon: ClipboardList, title: "Activity Logs", text: "Keep track of user activity and important changes across your application." },
  { icon: Search, title: "Search & Filters", text: "Find any user in seconds by name, email, role, or account status." },
  { icon: LockKeyhole, title: "Secure Access", text: "Suspend, activate, or restrict accounts instantly to keep your platform safe." },
  { icon: BarChart3, title: "Growth Insights", text: "Understand how your user base grows with clear charts and quick stats." },
];

const steps = [
  { title: "Create your account", text: "Sign up in seconds and open your admin dashboard." },
  { title: "Add and organize users", text: "Invite people, group them, and keep every profile up to date." },
  { title: "Assign roles and monitor", text: "Set permissions and watch activity logs as your platform grows." },
];

const highlights = ["Role-based access", "Activity tracking", "Clean dashboard"];

function Home() {
  return (
    <main
      id="top"
      className="min-h-screen overflow-x-clip bg-cover bg-top bg-no-repeat bg-fixed text-gray-900"
      style={{
        backgroundImage: `
          linear-gradient(
            to bottom,
            rgba(255,255,255,0.12),
            rgba(255,255,255,0.08)
          ),
          url(${cloudBackground})
        `,
      }}
    >
      <Navbar />

      {/* Hero */}
      <section className="relative px-6 pt-10 text-center sm:pt-5">
        <div className="mx-auto max-w-3xl">

          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
            Simplify User Management
            <span className="block bg-blue-700 mt-2 bg-clip-text text-transparent">
              All in One Place
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 font-medium text-gray-600 sm:text-lg">
            Manage users, roles, and permissions effortlessly. Everything you
            need to organize and control your platform, in a single clean
            dashboard.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              to="/signup"
              className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Get Started
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#features"
              className="rounded-full border border-white/90 bg-white/70 px-8 py-3.5 text-sm font-semibold text-gray-800 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white"
            >
              Explore Features
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-gray-700">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-1.5">
                <Check size={16} className="text-blue-600" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Dashboard preview */}
        <div className="relative mx-auto max-w-7xl not-odd: mt-10 ">
          <div className="absolute inset-x-10 top-12 h-3/4 rounded-full bg-white/60 blur-3xl" aria-hidden />
          <img
            src={dashboardPreview}
            alt="UserFlow dashboard preview"
            className="relative w-full animate-float drop-shadow-2xl motion-reduce:animate-none"
          />

          {/* Floating glass chips (desktop only) */}
          <div className="absolute left-0 top-16 hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/70 px-4 py-3 text-left shadow-xl shadow-blue-900/10 backdrop-blur-xl lg:flex">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600">
              <TrendingUp size={20} />
            </span>
            <div>
              <p className="text-xs text-gray-500">Total users</p>
              <p className="text-sm font-bold">2,847 <span className="text-green-600">+12%</span></p>
            </div>
          </div>
          <div className="absolute bottom-20 right-0 hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/70 px-4 py-3 text-left shadow-xl shadow-blue-900/10 backdrop-blur-xl lg:flex">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <ShieldCheck size={20} />
            </span>
            <div>
              <p className="text-xs text-gray-500">Roles</p>
              <p className="text-sm font-bold">12 active</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto mt-16 max-w-6xl scroll-mt-28 px-6">
        <Reveal className="text-center">
          <span className="inline-block rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-blue-600/20">
            Features
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to manage users
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-700">
            A simple and powerful platform to organize users, manage access,
            and keep track of important activity.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 3) * 100}>
              <div className="group h-full rounded-3xl border border-white/80 bg-white/70 p-7 shadow-lg shadow-blue-900/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/90 hover:shadow-xl hover:shadow-blue-900/10">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={24} />
                </span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto mt-24 max-w-6xl scroll-mt-28 px-6">
        <Reveal className="text-center">
          <span className="inline-block rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-blue-600/20">
            How it works
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            Up and running in three steps
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <div className="h-full rounded-3xl border border-white/80 bg-white/70 p-7 backdrop-blur-xl">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-sky-400 text-sm font-bold text-white shadow-md shadow-blue-600/30">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto mt-24 max-w-6xl px-6">
        <Reveal>
          <div className="rounded-[2rem] bg-blue-600 px-8 py-14 text-center text-white shadow-2xl shadow-blue-700/30">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Ready to take control of your users?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-blue-50">
              Create your account and start managing users, roles, and activity today.
            </p>
            <Link
              to="/signup"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-blue-700 shadow-lg transition-all hover:-translate-y-0.5"
            >
              Get Started Free
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}

export default Home;