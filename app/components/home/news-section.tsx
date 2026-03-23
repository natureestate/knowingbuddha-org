import { Icon } from "../icon";

const newsItems = [
  {
    type: "Event",
    title: "Global Meditation Connect at Wat Arun Ratchawararam",
    bg: "bg-surface-container-low hover:bg-surface-container-high",
  },
  {
    type: "Education",
    title: "Digital Dharma: Protecting Sacred Symbols Online",
    bg: "bg-surface-container-high hover:bg-surface-container-highest",
  },
] as const;

export function NewsSection() {
  return (
    <section className="py-20 md:py-32 bg-surface">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-6">
              Recent Activities
            </h2>
            <p className="text-on-surface-variant text-lg">
              Stay informed about our global missions and local foundation
              updates.
            </p>
          </div>
          <a
            href="#"
            className="text-primary font-bold border-b border-primary/30 pb-1 hover:border-primary transition-all"
          >
            View Archive
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-1">
          {/* ข่าวเด่น - ภาพใหญ่ */}
          <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-lg">
            <img
              className="w-full h-80 md:h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="Opening Ceremony of Global Meditation Connect"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsyHRAN5vPKa38lDSyPIpeLa9fY1rpYP8f8MKXUEgBCy4Er37IBpdf08tc7o3l0oRMPEfyhokNdq1h-FOpjqxY8sYFcIuhZGjRgBwz5AQ-G415dxGxc131ipm41cVFGXRD0r0O_SuHfdCo9WKZv42l29IIb0IWPdFlEsHUfdsKRlC-_goDtof3ReQUaeMErViI8K6DRE8c2iNusT1ZkrF8uWMMECIJQwVQb534FmuMEORqztZSaYWXG4U42GzHCybufBGEhS7_S66t"
            />
            <div className="absolute inset-0 bg-linear-to-t from-on-surface/90 via-on-surface/20 to-transparent flex flex-col justify-end p-8 md:p-10">
              <span className="text-primary-fixed-dim font-label text-sm mb-4">
                February 15, 2026
              </span>
              <h4 className="text-on-primary text-2xl md:text-3xl font-headline mb-4 leading-tight">
                Opening Ceremony of "Global Meditation Connect" at Wat Arun
              </h4>
              <p className="text-on-primary/70 mb-6 hidden md:block">
                Meditation Connecting Loving-Kindness to the World at Wat Arun
                Ratchawararam, Bangkok...
              </p>
              <Icon name="read_more" className="text-on-primary" />
            </div>
          </div>

          {/* ข่าวย่อย */}
          {newsItems.map((item) => (
            <div
              key={item.title}
              className={`${item.bg} p-8 md:p-10 flex flex-col justify-between group cursor-pointer transition-colors min-h-[180px]`}
            >
              <div>
                <span className="text-on-surface-variant/60 font-label text-xs uppercase tracking-widest mb-4 block">
                  {item.type}
                </span>
                <h4 className="font-headline text-lg md:text-xl mb-4 group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
              </div>
              <Icon
                name="arrow_right_alt"
                className="text-primary group-hover:translate-x-2 transition-transform"
              />
            </div>
          ))}

          {/* Newsletter */}
          <div className="md:col-span-2 bg-primary p-8 md:p-12 flex flex-col justify-center items-center text-center">
            <h3 className="text-on-primary font-headline text-xl md:text-2xl mb-6">
              Join our monthly newsletter for spiritual insights
            </h3>
            <div className="w-full max-w-md flex">
              <input
                className="w-full bg-on-primary/10 border-b border-on-primary/30 text-on-primary placeholder:text-on-primary/50 focus:border-on-primary outline-none px-4 py-2"
                placeholder="Your email address"
                type="email"
              />
              <button className="text-on-primary font-bold ml-4 hover:opacity-70 transition-opacity cursor-pointer">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
