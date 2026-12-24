import { Link } from "react-router";
import userflowLogo from "../assets/userflow-logo.webp";

function Footer() {
  return (
    <footer className="mx-auto mt-24 max-w-6xl px-6 pb-8">
      <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-white/70 bg-white/60 px-6 py-5 backdrop-blur-xl sm:flex-row">
        <Link to="/" className="h-9 overflow-hidden">
          <img src={userflowLogo} alt="UserFlow" className="h-10 mt-1 w-auto" />
        </Link>
        <p className="text-center text-sm text-gray-600">
          © 2026 UserFlow. A portfolio project by Arish Gillani.
        </p>
        <div className="flex gap-5 text-sm font-medium text-gray-700">
          <a href="#features" className="hover:text-blue-600">Features</a>
          <a href="#how-it-works" className="hover:text-blue-600">How it works</a>
          <a
            href="https://github.com/arishgillani/userflow"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-600"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;