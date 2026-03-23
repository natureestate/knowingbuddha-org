import { Link } from "@tanstack/react-router";
import { Globe, Share2, Mail } from "lucide-react";

const discoverLinks = [
  { label: "Biography", to: "/biography" },
  { label: "Teachings", to: "/teachings" },
  { label: "Dos & Don'ts", to: "/dos-and-donts" },
] as const;

const orgLinks = [
  { label: "About Us", to: "/get-involved" },
  { label: "Volunteer", to: "/get-involved" },
  { label: "Contact Us", to: "/get-involved" },
] as const;

export function Footer() {
  return (
    <footer className="w-full rounded-t-3xl mt-20 bg-surface-container-low">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 md:px-16 py-16 md:py-20 w-full">
        <div className="md:col-span-1">
          <div className="text-xl font-bold text-on-surface mb-6 font-headline uppercase tracking-widest">
            Knowing Buddha
          </div>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-8 font-light">
            An organization committed to preserving the dignity of Buddhism and
            the image of the Buddha through education and respect.
          </p>
          <div className="flex gap-4">
            {[Globe, Share2, Mail].map((LucideIcon, i) => (
              <span
                key={i}
                className="p-2 rounded-full border border-outline-variant cursor-pointer hover:bg-primary hover:text-on-primary transition-all"
              >
                <LucideIcon className="w-5 h-5" />
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h5 className="font-bold text-on-surface text-sm uppercase tracking-widest mb-4">
            Discover
          </h5>
          {discoverLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-on-surface-variant text-sm hover:underline decoration-primary/30 underline-offset-4 transition-all"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <h5 className="font-bold text-on-surface text-sm uppercase tracking-widest mb-4">
            Organization
          </h5>
          {orgLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-on-surface-variant text-sm hover:underline decoration-primary/30 underline-offset-4 transition-all"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <h5 className="font-bold text-on-surface text-sm uppercase tracking-widest mb-4">
            Legal
          </h5>
          <a
            href="#"
            className="text-on-surface-variant text-sm hover:underline decoration-primary/30 underline-offset-4 transition-all"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-on-surface-variant text-sm hover:underline decoration-primary/30 underline-offset-4 transition-all"
          >
            Terms of Service
          </a>
        </div>
      </div>

      <div className="px-8 md:px-16 py-8 border-t border-outline-variant/10 text-center md:text-left">
        <p className="text-on-surface-variant text-sm tracking-tight opacity-80">
          © {new Date().getFullYear()} Knowing Buddha Organization. All Rights
          Reserved.
        </p>
      </div>
    </footer>
  );
}
