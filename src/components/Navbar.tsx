import { profile } from "@/data/portfolio";
import { Menu } from "lucide-react";

const links = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Contact",
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080812]/90 backdrop-blur-xl">
      <div className="container-width flex items-center justify-between px-6 py-5">
        {/* Logo */}
        <a href="#home" className="text-2xl font-bold tracking-wide">
          {profile.name}
          <span className="text-purple-500">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 text-sm text-gray-300 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="transition duration-300 hover:text-purple-400"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Hire Me */}
        <a
          href="#contact"
          className="hidden rounded-lg bg-purple-600 px-5 py-2 text-sm font-medium transition hover:bg-purple-500 sm:inline-flex"
        >
          Hire Me
        </a>

        {/* Mobile Menu Icon */}
        <button
          type="button"
          aria-label="Open navigation menu"
          className="text-gray-300 transition hover:text-purple-400 md:hidden"
        >
          <Menu size={25} />
        </button>
      </div>
    </nav>
  );
}