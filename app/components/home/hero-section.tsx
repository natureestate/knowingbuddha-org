import { Link } from "@tanstack/react-router";
import { Icon } from "../icon";

export function HeroSection() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover"
          alt="Serene silhouette of a Buddha statue against a golden sunrise"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpI1JkT_hLzCZr8vyqSymueeuH4odqsE5zP9w9DUDZ-7_h2t6Y_YvTIzAPAX2Bopzd35cavUaem86msvT4U2Y35cpGCavCYmIWBpuLmsrTQfFa7IPqJFy2564B6uc0paGggY8SJN5r323pGyrFq_s9A8B7KNOPDi9LyiIfEgSwh6S72T82lf-UKyWJeEhpTbf3k9Q4f0uIymMiiPhXzgGgM7zI3W0YEmejgCk8AXZKbYS9rfb2KNVgJiMt5BN_CqpMpk0CtEX-gpQM"
        />
        <div className="absolute inset-0 bg-linear-to-r from-surface/60 via-surface/20 to-transparent" />
      </div>

      <div className="container mx-auto px-6 md:px-12 z-10">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-xs tracking-widest uppercase mb-6">
            Mindfulness & Respect
          </span>

          <h1 className="font-headline text-5xl sm:text-7xl md:text-8xl text-on-surface leading-tight mb-8">
            The Path of <br />
            <span className="italic text-primary">Serenity</span>
          </h1>

          <p className="text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-lg mb-12 font-light">
            To know Buddha is to know the ultimate truth. We are dedicated to
            protecting the sanctity of Buddha's image and promoting the essence
            of his wisdom.
          </p>

          <div className="flex flex-wrap gap-4 md:gap-6">
            <Link
              to="/teachings"
              className="bg-primary text-on-primary px-8 md:px-10 py-3.5 md:py-4 rounded-lg font-medium flex items-center gap-2 group transition-all"
            >
              Explore Teachings
              <Icon
                name="arrow_forward"
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              to="/get-involved"
              className="bg-surface-container-highest text-on-surface px-8 md:px-10 py-3.5 md:py-4 rounded-lg font-medium hover:bg-surface-container-high transition-all"
            >
              Our Mission
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
