
import { Link } from "react-router";
import Navbar from "../components/Navbar";
import cloudBackground from "../assets/cloud-background.png";
import dashboardPreview from "../assets/dashboard-preview.png";
import { Users, ShieldCheck, ClipboardList } from "lucide-react";

function Home() {
  return (
    <main
      className="min-h-screen bg-cover bg-top bg-no-repeat"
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

      {/* Hero section */}
      <section className="relative overflow-hidden">

        {/* Hero content */}
        <div className="mx-auto max-w-4xl mt-[-20px] px-6 pt-20 pb-12 text-center">

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Simplify User Management,
            <span className="block text-blue-700">
              All in One Place
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-700 sm:text-lg">
            Manage users, roles, and permissions effortlessly.
            Everything you need to organize and control your
            platform, all in one place.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              to="/signup"
              className="rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700"
            >
              Get Started
            </Link>

            <a
              href="#features"
              className="rounded-full border border-white bg-white/70 px-8 py-3 text-sm font-semibold text-gray-800 backdrop-blur-sm transition hover:bg-white"
            >
              Explore Features
            </a>

          </div>

        </div>

        {/* Dashboard Preview */}
        <div className="mx-auto mt-[-40px] max-w-[1300px]">
          <img
            src={dashboardPreview}
            alt="UserFlow dashboard preview"
            className="w-full h-auto object-contain "
          />
        </div>

      </section>


      {/* Features Section */}
      <section
        id="features"
        className="mx-auto max-w-7xl px-6 py-10"
      >
        <div className="text-center">
          <span className="rounded-full px-5 pb-1 bg-sky-500 text-3xl font-bold text-white ">
            Features
          </span>

          <h2 className="mt-10 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything You Need to Manage Users
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            A simple and powerful platform to organize users,
            manage access, and keep track of important activities.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">

          {/* User Management */}
          <div className="rounded-2xl border border-white/70 bg-white/80 p-8 shadow-lg shadow-blue-900/5 backdrop-blur-md transition hover:-translate-y-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <Users size={24} />
            </div>

            <h3 className="mt-6 text-xl font-semibold text-gray-900">
              User Management
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              Create, update, search, and manage users from one
              centralized dashboard.
            </p>
          </div>

          {/* Roles & Permissions */}
          <div className="rounded-2xl border border-white/70 bg-white/80 p-8 shadow-lg shadow-blue-900/5 backdrop-blur-md transition hover:-translate-y-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <ShieldCheck size={24} />
            </div>

            <h3 className="mt-6 text-xl font-semibold text-gray-900">
              Roles & Permissions
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              Organize access with different roles and manage
              permissions for your users.
            </p>
          </div>

          {/* Activity Logs */}
          <div className="rounded-2xl border border-white/70 bg-white/80 p-8 shadow-lg shadow-blue-900/5 backdrop-blur-md transition hover:-translate-y-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <ClipboardList size={24} />
            </div>

            <h3 className="mt-6 text-xl font-semibold text-gray-900">
              Activity Logs
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              Keep track of user activities and important changes
              across your application.
            </p>
          </div>

        </div>
      </section>


    </main>
  );
}

export default Home;
