import { Link } from "@tanstack/react-router";
import { Icon } from "../icon";

const pillars = [
  {
    icon: "history_edu",
    title: "Biography",
    description:
      "Trace the journey of Siddhartha Gautama from a sheltered prince to the Enlightened One under the Bodhi tree.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA2xqV3okrsrp44A4PBC3uT6emgeFNS8H4cQa1_FqxL_Sv_mKLTVJ5XTIZ_exhmqDopxzXNRm3FEtiP2hp2Uaq5FIDfedr6rggivUPeVp2KllEWNUL0KAOZEg0IFEW2Md86vtY1QGYm1dBpR5QvRsf0fx_WaXZXx0Tba5_TuBu0zW9mo-IHPNOraFN9y8URRgH59fw1UG06e0hnDAfIz4s5aq1-mGLWvtKbqI_juqQbHcMHiQEEbGpUG5n4VJkeQ5-CccPwoNvtg2N2",
    imageAlt: "Ancient stone carving depicting scenes from the life of Buddha",
    linkLabel: "Read His Life",
    to: "/biography",
    offsetClass: "",
  },
  {
    icon: "local_library",
    title: "Teachings",
    description:
      "Understand the Four Noble Truths and the Eightfold Path—the timeless map to spiritual liberation and inner peace.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCu8aAO1NNCUzIG3uCfq0cUym3FcU06NE9vlpfC3iktIAmiKyatJv0ZkRp3rNdEGCR2oXdpvrEIW8ddP71dsg9fqrnJrO6vVMvQbnoxCBv4k64uApuqkw3oQQMjO1P-71BLvX_aH-uUDtWff9-59Zrcx2ZoYf8nh_4dIOJ0E5wLiuThUuXYzC4CTOX3Mo4g4HYbbRLuFQ2rlAt8011TrjvyrwCVokLHGHVGr7BkJQqA_lhByz9X-1WrUi6wu1m9rXpaWWBwNjwYLsfs",
    imageAlt: "A tranquil meditation space with light filtering through windows",
    linkLabel: "Dharma Study",
    to: "/teachings",
    offsetClass: "md:mt-16",
  },
  {
    icon: "verified",
    title: "Dos & Don'ts",
    description:
      "Practical guidance on how to show reverence to Buddha images in art, home decor, and public spaces.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCLlynhFUq7He8nEoO8BU-SK1ofoaJGBhmzBYsOOHWLE0rM3_GHYXSqcWt7zGwG5dYqGMhQrr0pyHiQKFYlSztKD1K7z09ps_y6EoFtwkL4SRsZNBIZd4X5cGM2lXCRyOotrmJkWOieyPnDxN5jaYf8-NyB5D7QWERteAeXHzgTrtlha4-0L2fF2sf1L6MYlGqv4IUsMDmTq-TVwTzN4uZEUPHuW6cw7X8xOCZk-iADm56hTyV05I1sKw04D5BVDCsHgSMGMIKGA9DO",
    imageAlt: "Respectful display of a Buddha image in a sacred context",
    linkLabel: "Guideline Portal",
    to: "/dos-and-donts",
    offsetClass: "",
  },
] as const;

export function CorePillarsSection() {
  return (
    <section className="py-20 md:py-32 bg-surface-container-low overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-14 md:mb-20">
          <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-4">
            Core Pillars
          </h2>
          <p className="text-on-surface-variant">
            Deepen your journey through our curated paths of discovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className={`group relative bg-surface-container-lowest rounded-xl p-8 shadow-[0_40px_60px_-20px_rgba(27,28,28,0.05)] transition-all hover:-translate-y-2 ${pillar.offsetClass}`}
            >
              <div className="mb-10 text-primary">
                <Icon name={pillar.icon} className="text-4xl" />
              </div>

              <h3 className="font-headline text-2xl md:text-3xl mb-4 group-hover:text-primary transition-colors">
                {pillar.title}
              </h3>

              <p className="text-on-surface-variant mb-12 leading-relaxed">
                {pillar.description}
              </p>

              <div className="relative h-52 md:h-64 rounded-lg overflow-hidden">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt={pillar.imageAlt}
                  src={pillar.image}
                />
              </div>

              <Link
                to={pillar.to}
                className="mt-8 flex items-center gap-2 text-primary font-bold group-hover:underline underline-offset-8"
              >
                {pillar.linkLabel}
                <Icon name="north_east" className="text-sm" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
