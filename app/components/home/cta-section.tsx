import { Link } from "@tanstack/react-router";

export function CtaSection() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-surface-container-low">
      <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none flex items-start justify-end">
        <span
          className="material-symbols-outlined text-primary"
          style={{
            fontSize: "400px",
            fontVariationSettings: "'wght' 100",
          }}
        >
          spa
        </span>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl">
          <h2 className="font-headline text-4xl md:text-6xl text-on-surface mb-8">
            Support Our <br />
            <span className="text-primary italic">Global Mission</span>
          </h2>

          <p className="text-lg md:text-xl text-on-surface-variant leading-relaxed mb-12 font-light">
            Help us preserve the wisdom of the Buddha for generations to come.
            Your support enables our educational programs, legal advocacy, and
            spiritual outreach.
          </p>

          <div className="flex flex-wrap gap-6 md:gap-8 items-center">
            <Link
              to="/get-involved"
              className="bg-primary text-on-primary px-10 md:px-12 py-4 md:py-5 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-primary/20 transition-all"
            >
              Donate Now
            </Link>
            <Link
              to="/get-involved"
              className="text-on-surface font-bold flex items-center gap-3 group"
            >
              Become a Volunteer
              <div className="w-10 h-px bg-on-surface group-hover:w-16 transition-all" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
