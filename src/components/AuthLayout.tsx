import { Link } from "react-router";
import { ShieldCheck, Users, ClipboardList } from "lucide-react";
import type { ReactNode } from "react";
import Navbar from "./Navbar";
import userflowLogo from "../assets/userflow-logo.webp";
import cloudBackground from "../assets/cloud-background.webp";

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
};

const perks = [
  { icon: Users, text: "Manage every user from one dashboard" },
  { icon: ShieldCheck, text: "Control access with roles & permissions" },
  { icon: ClipboardList, text: "Track activity with detailed logs" },
];

function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <main
      className="flex min-h-screen flex-col overflow-x-clip bg-cover bg-center bg-fixed bg-no-repeat text-gray-900"
      style={{
        backgroundImage: `
          linear-gradient(to bottom, rgba(255,255,255,0.12), rgba(255,255,255,0.08)),
          url(${cloudBackground})
        `,
      }}
    >
      <Navbar />

      <div className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/80 bg-white/70 shadow-2xl shadow-blue-900/15 backdrop-blur-2xl lg:grid-cols-2">
          {/* Left: branding panel (desktop only) */}
          <aside className="relative hidden flex-col justify-between overflow-hidden bg-blue-600 p-10 text-white lg:flex">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" aria-hidden />
            <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" aria-hidden />

            <div className="relative">
              <h2 className="text-3xl font-bold leading-tight">
                Simplify user management, <br /> All in one place.
              </h2>
              <p className="mt-3 text-white">
                Everything you need to organize and control your platform.
              </p>
            </div>

            <ul className="relative space-y-4">
              {perks.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-3 rounded-2xl border border-white/25 bg-white/15 px-4 py-3 text-sm font-medium backdrop-blur"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
                    <Icon size={18} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </aside>

          {/* Right: form */}
          <section className="p-7 sm:p-10">
            <Link to="/" className="block h-10 w-fit overflow-hidden">
              <img src={userflowLogo} alt="UserFlow" className="h-12 w-auto" />
            </Link>

            <h1 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
            <p className="mt-2 text-sm text-gray-600">{subtitle}</p>

            <div className="mt-7">{children}</div>

            <p className="mt-7 text-center text-sm text-gray-600">{footer}</p>
          </section>
        </div>
      </div>
    </main>
  );
}

export default AuthLayout;