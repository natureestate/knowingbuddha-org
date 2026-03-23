import { Link } from "@tanstack/react-router";
import { Icon } from "./icon";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Biography", to: "/biography" },
  { label: "Teachings", to: "/teachings" },
  { label: "Dos & Don'ts", to: "/dos-and-donts" },
  { label: "Get Involved", to: "/get-involved" },
] as const;

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl">
      <div className="flex justify-between items-center px-6 md:px-12 py-5 max-w-screen-2xl mx-auto">
        <Link
          to="/"
          className="text-xl md:text-2xl font-semibold text-primary uppercase tracking-widest font-headline"
        >
          Knowing Buddha
        </Link>

        <div className="hidden lg:flex items-center gap-10 font-headline italic tracking-wide">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-on-surface-variant hover:text-primary transition-colors duration-300"
              activeProps={{
                className:
                  "text-primary border-b-2 border-primary pb-1 font-bold",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <Icon
            name="search"
            className="text-on-surface-variant cursor-pointer hover:text-primary transition-all"
          />
          <Link
            to="/get-involved"
            className="bg-primary text-on-primary px-6 md:px-8 py-2.5 rounded-lg font-medium hover:bg-primary-container transition-all text-sm md:text-base"
          >
            Donate
          </Link>
        </div>
      </div>
    </nav>
  );
}
