import { createFileRoute } from "@tanstack/react-router";
import { Icon } from "~/components/icon";

export const Route = createFileRoute("/dos-and-donts")({
  component: DosAndDontsPage,
  head: () => ({
    meta: [{ title: "Dos & Don'ts Regarding Buddha | Knowing Buddha" }],
  }),
});

const donts = [
  { icon: "block", title: "Commercial Decoration", desc: "Avoid placing Buddha statues in bars, clubs, or as home furniture (like side tables or bookends). His image is not a lifestyle accessory.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPkVIxJQW2X4Akzqm7mpuvdBH5M2vR5ZGoypQ17AodM4vix9B0XECVTJSXoGaW_26ObNfVwyCMnWyz4vigxfgmh-gQctBWuAfs5d7yR8KzuAiK0NMv_Skox9e39a8pm8Wbm87Ej1a7MIXPG_Z78KUJv4-XM5MElUmWT3PDm3vMfeI_yIsi7ioDEnJZxmwSw7A0GvCkqxjcApkmVwBPgN7Xysc5U3TPux60ksaQIcNEUxPkK-QrGNmy3Wk7X-m_-E4tC66I9wAwHwKQ" },
  { icon: "ink_pen", title: "Body Art & Fashion", desc: "Buddha tattoos, especially on the lower parts of the body, are considered highly disrespectful. Similarly, images on clothing like shoes or underwear are offensive." },
  { icon: "south", title: "Inappropriate Placement", desc: "Never place Buddha's image on the floor, in bathrooms, or near footwear. High-traffic areas where people walk over the image should be avoided." },
] as const;

function DosAndDontsPage() {
  return (
    <>
      {/* Hero */}
        <header className="relative pt-8 md:pt-12 pb-16 md:pb-20 px-6 md:px-12 max-w-screen-2xl mx-auto overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 z-10">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest uppercase mb-8">
                Essential Guide
              </div>
              <h1 className="font-headline text-4xl md:text-5xl lg:text-7xl font-bold text-on-surface leading-tight mb-8">
                Respecting Buddha: <br />
                <span className="italic font-normal text-primary">A Visual Guide</span>
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-2xl mb-10">
                Buddha is not just a symbol or a decorative element. To millions, he represents the enlightened path. This guide helps you navigate the fine line between appreciation and appropriation.
              </p>
            </div>
            <div className="lg:col-span-5 relative">
              <div className="aspect-4/5 rounded-xl overflow-hidden bg-surface-container-low shadow-2xl relative">
                <img alt="Serene Buddha Statue in Temple" className="w-full h-full object-cover grayscale-20 hover:grayscale-0 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAd4lGphyp5FjaqOm6n8M24QzK0O1NyJC7P8TFTUZkaPUEYV9ffo4kxtoFA0S586syID7R6uapVCpSKU4lnLsut_lx_1YbcN-DDZ8_B1TghL_grgPeiF5pI6UVuEVKZQ27TuzmJtnAvH1D3HvZxl36uzSihrnxE7QHylg-3lCUK484JKjcRVYyzG2S698OC51tPUSs3cwJYArLOz_8aUptcMhUGbMzFCPhKLl9CUqG4AU0KIDV3t6O88VrfBShuvZu9gIfbLdi5Lx4S" />
                <div className="absolute inset-0 bg-linear-to-t from-background/40 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-surface-container-lowest p-6 rounded-lg shadow-xl max-w-xs hidden md:block">
                <p className="font-headline italic text-primary text-lg">"The image of Buddha is the symbol of the Buddha himself."</p>
              </div>
            </div>
          </div>
        </header>

        {/* Correct Practice (Dos) */}
        <section className="py-16 md:py-24 bg-surface-container-low">
          <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
            <div className="mb-12 md:mb-16">
              <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6">Correct Practice</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed max-w-2xl">
                Treating Buddha's image with dignity fosters a peaceful environment and shows deep respect for Buddhist culture.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 group">
                <div className="bg-surface-container-lowest p-1 rounded-xl overflow-hidden hover:shadow-lg transition-all">
                  <div className="aspect-video relative overflow-hidden rounded-lg">
                    <img alt="Elevated Altar" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0sStfC0Uq7TFJj3DAyeGPgydDwLiupNNP_qOwosOg4psaGwWqO5UsUtID8zzEddWSCVXnYFqwBIKISnENbM2H58CKjxZpxvISVl9gpInpti0XfeXQ0SqUbVBBWcAtDOD2_5ox508JnJa8a5hOOBAURFkM_eBeJ7HDBuLIKNZuNda97w40XZ_XPctiEFQ5c2N9A5QRdLJ8e4cqfeaOsKJuNUjM250H0wXjs9BqnsnugM8pdoN9jQ1fLJom4uce-oHIICXhsyt7FBC0" />
                    <div className="absolute top-4 left-4 bg-primary text-on-primary px-4 py-1 rounded-full text-xs font-bold uppercase">Elevation</div>
                  </div>
                  <div className="p-6 md:p-8">
                    <h3 className="font-headline text-2xl font-bold mb-3">Place in High, Clean Places</h3>
                    <p className="text-on-surface-variant leading-relaxed">Buddha's image should always be placed at head level or higher, in a clean, dedicated space.</p>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-lowest h-full p-8 rounded-xl flex flex-col justify-between hover:shadow-lg transition-all">
                <div>
                  <Icon name="self_improvement" className="text-primary text-4xl mb-6" />
                  <h3 className="font-headline text-2xl font-bold mb-3">Meditation & Inspiration</h3>
                  <p className="text-on-surface-variant leading-relaxed">Use images as focal points for mindfulness and to remind oneself of the virtues of compassion and wisdom.</p>
                </div>
              </div>
              <div className="bg-surface-container-lowest h-full p-8 rounded-xl flex flex-col justify-between hover:shadow-lg transition-all">
                <div>
                  <Icon name="temple_buddhist" className="text-primary text-4xl mb-6" />
                  <h3 className="font-headline text-2xl font-bold mb-3">Reverence in Temples</h3>
                  <p className="text-on-surface-variant leading-relaxed">When visiting sacred sites, dress modestly and maintain a quiet, respectful demeanor to honor the space.</p>
                </div>
              </div>
              <div className="md:col-span-2 bg-surface-container-lowest p-1 rounded-xl overflow-hidden hover:shadow-lg transition-all">
                <div className="flex flex-col md:flex-row h-full">
                  <div className="md:w-1/2 relative overflow-hidden min-h-[250px]">
                    <img alt="Careful Handling" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPy1GHxSkqV4POYYujyp5n43OzS6iceGREP5OLgU4dhmGdCeAk_oR3pOppsrkdTaHjxMeiEf5hTab5Aq5F3JDUUJ24j-m6vvEJOC-fuwIiEFu1z0RZyGsGnxLrmwdMfyLWA_Fud73NXvta4x0K7oUyz7LOFFrR-boIshV51OIs-CCtK2Pb-uNybTJwq9lXQVHbz-s8W5n5Ywg9E9KWAWAFTAclv6hXKpzdjc5WVR9wF3n-MmuWJ4hB69PX5TprKUhD_W8mHaciX6Y1" />
                  </div>
                  <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
                    <h3 className="font-headline text-2xl font-bold mb-3">Maintenance & Care</h3>
                    <p className="text-on-surface-variant leading-relaxed mb-6">Regularly dust and clean statues with a dedicated, clean cloth. Treat the image as you would a highly respected guest in your home.</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
                        <Icon name="verified" className="text-on-secondary-container text-xl" />
                      </div>
                      <span className="text-sm font-bold tracking-tight">KBO RECOMMENDED</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Common Mistakes (Don'ts) */}
        <section className="py-16 md:py-24 bg-surface">
          <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-32">
                <h2 className="font-headline text-4xl md:text-5xl font-bold mb-8 text-on-surface leading-tight">
                  Common <br /><span className="text-secondary italic">Mistakes</span>
                </h2>
                <p className="text-on-surface-variant text-lg leading-relaxed mb-10">
                  Using Buddha's image as a mere design element is insensitive. These common mistakes often stem from a lack of information rather than malice.
                </p>
                <div className="p-6 border-l-4 border-secondary bg-surface-container-low rounded-r-lg">
                  <p className="italic text-secondary">"Buddha is not furniture. He is not a tattoo. He is the Father of Buddhism."</p>
                </div>
              </div>
              <div className="lg:col-span-8 space-y-8">
                {donts.map((d) => (
                  <div key={d.title} className="bg-surface-container-lowest p-6 md:p-8 rounded-xl flex flex-col sm:flex-row items-start gap-6 md:gap-8 shadow-sm group hover:shadow-md transition-all">
                    <div className="bg-error-container text-on-error-container p-4 rounded-full shrink-0">
                      <Icon name={d.icon} className="text-3xl" />
                    </div>
                    <div>
                      <h3 className="font-headline text-2xl font-bold mb-4">{d.title}</h3>
                      <p className="text-on-surface-variant leading-relaxed mb-4">{d.desc}</p>
                      {"image" in d && d.image && (
                        <img alt={d.title} className="w-full h-48 object-cover rounded-lg opacity-80 grayscale group-hover:grayscale-0 transition-all duration-500" src={d.image} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-4xl mx-auto bg-primary py-12 md:py-16 px-8 md:px-12 rounded-3xl text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="font-headline text-3xl md:text-5xl font-bold text-on-primary mb-6">Take the Full Guide With You</h2>
              <p className="text-on-primary/80 text-lg mb-12 max-w-xl mx-auto">
                Download our comprehensive PDF guide on the correct way to treat Buddha images, available in 12 languages.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-surface-container-lowest text-primary px-8 md:px-10 py-4 rounded-md font-bold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 cursor-pointer">
                  <Icon name="download" /> DOWNLOAD PDF GUIDE
                </button>
                <button className="bg-transparent border-2 border-on-primary/30 text-on-primary px-8 md:px-10 py-4 rounded-md font-bold text-lg hover:bg-on-primary/10 transition-all flex items-center justify-center gap-3 cursor-pointer">
                  <Icon name="share" /> SHARE THE MESSAGE
                </button>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
