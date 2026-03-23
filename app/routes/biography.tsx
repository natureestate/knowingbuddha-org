import { createFileRoute } from "@tanstack/react-router";
import { Icon } from "~/components/icon";

export const Route = createFileRoute("/biography")({
  component: BiographyPage,
  head: () => ({
    meta: [{ title: "Biography | Knowing Buddha" }],
  }),
});

const fourSights = [
  { icon: "elderly", title: "Old Age", desc: "The realization that time spares no one, and beauty is but a fleeting moment." },
  { icon: "medical_services", title: "Sickness", desc: "Confronting the fragility of the human form and the inevitability of physical suffering." },
  { icon: "heart_broken", title: "Death", desc: "The ultimate truth of impermanence that ended the prince's dream of an eternal kingdom." },
  { icon: "self_improvement", title: "The Ascetic", desc: "The sight of a wandering monk, peaceful amidst chaos, hinting at a path to liberation." },
] as const;

const middleWaySteps = [
  { num: "01", title: "Ascetic Struggle", desc: "Six years of extreme self-mortification led only to physical weakness, not wisdom." },
  { num: "02", title: "The Middle Path", desc: "Realizing that neither indulgence nor deprivation leads to peace, Siddhartha chose the path of balance." },
  { num: "03", title: "The Bodhi Tree", desc: "Vowing not to rise until he achieved realization, he sat in meditation at Bodh Gaya as the morning star rose." },
] as const;

function BiographyPage() {
  return (
    <>
      {/* Hero */}
        <section className="relative min-h-screen flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-r from-surface via-surface/40 to-transparent z-10" />
          <img
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-30"
            alt="Serene statue of Buddha with soft lighting"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWpoJ4fib8Hb5o8ZPmgwsxxNxJPJY0e9fhsE_CfoO96H858dfMVLVzyAp8BeCgNJVliL2s6QHmbIITpXbSWgi7dS77_25s4_yjJVKupQLT4PvTkXRaU8UyyfhRCEW_34OsziOPsk3YkOTOxa4LCLyqztdxr4OPGYUJ5LVFwgiaOrQL3nPEDkZ_ONFhrbt8YymguOFCDAhqueBAJhO_aXCaUc_Rp_ALSyqV-vTbMdhAqDkhs90DTip6dAHas60la01wLgwnVzYUcYmA"
          />
          <div className="container mx-auto px-6 md:px-12 relative z-20">
            <div className="max-w-4xl">
              <span className="inline-block px-4 py-1 mb-6 rounded-full bg-secondary-container text-on-secondary-container text-sm tracking-widest uppercase">
                The Great Teacher
              </span>
              <h1 className="font-headline text-5xl md:text-7xl lg:text-9xl text-on-surface leading-tight mb-8">
                The Journey of the <br />
                <span className="text-primary italic">Awakened One</span>
              </h1>
              <p className="font-headline text-lg md:text-2xl text-on-surface-variant max-w-2xl leading-relaxed italic">
                From the golden gates of Kapilavastu to the serene shade of the Bodhi tree, discover the path of the prince who became the light of the world.
              </p>
            </div>
          </div>
        </section>

        {/* The Royal Beginning */}
        <section className="py-20 md:py-32 bg-surface">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-center">
              <div className="md:col-span-5 relative">
                <div className="aspect-3/4 rounded-lg overflow-hidden shadow-2xl">
                  <img className="w-full h-full object-cover" alt="Ancient palace ruins in golden hour" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoRq_01SRwP7T0ry3-Gi59_G-BWYf13-7eo2vOk2lFRlLkX56ITkCjiHs_SNt5fEBMiia0lIxoY9OTjkpDrJB0RtC1Q4YMcDxZsMhdJJ7Skq9by0NDGSp3rvry_zm1fXnpFrHOTpwqAC5Ia235k_OWtzMvK4eMzbTVPn34_w-cfhB56wJaQarEK40OlxGYU5OerEMzAisbipexrPWBNLGXjnobEl3HrKKhCrCiZ_adK7_6nE2qx0_asq9DljpY7DdpbUqkQenV76oL" />
                </div>
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
              </div>
              <div className="md:col-span-7">
                <h2 className="font-headline text-4xl md:text-5xl mb-8 text-on-surface">The Royal Beginning</h2>
                <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed">
                  <p>Siddhartha Gautama was born in the 6th century BCE in Lumbini, present-day Nepal. As the son of King Suddhodana, leader of the Shakya clan, he was raised in a world of unparalleled luxury.</p>
                  <p>Sheltered from the world's suffering within the palace walls, the young prince excelled in all things—arts, philosophy, and combat. Yet, even amidst the opulence of Kapilavastu, a quiet curiosity stirred within him regarding the nature of existence beyond the golden gates.</p>
                  <div className="pt-6">
                    <span className="font-headline italic text-primary text-xl">"His life was a tapestry of gold and silk, yet his heart sought the truth of the thread."</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Four Sights */}
        <section className="py-20 md:py-32 bg-surface-container-low">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center mb-16 md:mb-20">
              <h2 className="font-headline text-4xl md:text-5xl mb-4">The Four Sights</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">The encounters that shattered the illusion of the palace and set Siddhartha on his true path.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {fourSights.map((s) => (
                <div key={s.title} className="bg-surface-container-lowest p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Icon name={s.icon} className="text-primary" />
                  </div>
                  <h3 className="font-headline text-2xl mb-4">{s.title}</h3>
                  <p className="text-on-surface-variant leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The Great Renunciation */}
        <section className="relative py-28 md:py-40 overflow-hidden bg-on-surface text-surface">
          <div className="absolute inset-0 opacity-20">
            <img className="w-full h-full object-cover" alt="Deep blue night sky over ancient forest" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2OL-eTs43cizB9XemhscTSV49U9K6Oik4-Y0AOJAnFE6IoMpZ2_DzCzqyoOInnagZjUpAS7gaKzIA0w1beme6mSxLdZx3ypWuqMSKSAddQZUQTeshPxbdAfQ1uwOnQkE8Iz4yXXQGyRG9bARHBhYBvMwSx-pEUcTnVlGRZ0tUO3cAqpdYhHcE-8zU9HV6ntWeM22PGGBlGPqSqlSsc6golRss5BR85qz0xw-mwcXICA0FERp1_UC6wfV8lg28VUwjO9KzSMkCVj4d" />
          </div>
          <div className="container mx-auto px-6 md:px-12 relative z-10">
            <div className="max-w-3xl">
              <h2 className="font-headline text-4xl md:text-5xl mb-8">The Great Renunciation</h2>
              <p className="text-xl leading-relaxed mb-8 font-headline italic">"The world is in flames. I must find the water that can extinguish it."</p>
              <p className="text-lg opacity-80 leading-relaxed">
                At the age of 29, under the cover of a silent midnight, Prince Siddhartha left his wife, child, and kingdom. He cut his long hair, traded his royal robes for the simple orange cloth of a mendicant, and entered the forest. This was not a flight from responsibility, but a courageous leap toward the ultimate responsibility: finding the cure for universal suffering.
              </p>
            </div>
          </div>
        </section>

        {/* The Middle Way */}
        <section className="py-20 md:py-32 bg-surface">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
              <div>
                <h2 className="font-headline text-4xl md:text-5xl mb-12">The Middle Way</h2>
                <div className="space-y-12">
                  {middleWaySteps.map((s) => (
                    <div key={s.num} className="flex gap-6">
                      <div className="text-primary font-headline text-4xl">{s.num}</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">{s.title}</h4>
                        <p className="text-on-surface-variant">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="bg-surface-container-high rounded-3xl p-4 transform rotate-2">
                  <img className="rounded-2xl shadow-xl w-full" alt="Close up of Bodhi tree leaves" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCz2IhvJ66WMJkKZ3doGKy6-9YZmRnwbN7ZlwJ30shV25vkR4tfJTgiLcxksk3z14c5J4FzBgA2w-YZ5VXx9UFVH-5CLcUzvFl9yS6_SHzl4sNZ6w8m-OgrRfD09A40LNg6_21V4q32-lyQwFzqFeu1obOQyurgHfdt0TiHQiPpl-4u_PhLptQoz8Zqm_6Hd0f8BaMCSTPXqO6wIH0BT76Q1yAA2F8_C4ZQJAwNzdKaWyRrguKDgYo6C29ellhjFWZrWYXHyDT4z_Ie" />
                </div>
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Turning the Wheel of Dharma */}
        <section className="py-20 md:py-32 bg-surface-container-low">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-headline text-4xl md:text-5xl mb-16">Turning the Wheel of Dharma</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
                <div className="bg-surface-container-lowest p-10 rounded-2xl">
                  <h3 className="font-headline text-2xl mb-6 text-primary">The Four Noble Truths</h3>
                  <ul className="space-y-4 text-on-surface-variant">
                    {["Dukkha: The Truth of Suffering", "Samudaya: The Origin of Suffering", "Nirodha: The Cessation of Suffering", "Magga: The Path to Liberation"].map((t) => (
                      <li key={t} className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-surface-container-lowest p-10 rounded-2xl border-l-4 border-primary">
                  <h3 className="font-headline text-2xl mb-6 text-primary">The First Sermon</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    At Deer Park in Sarnath, the Buddha shared his realization with five former companions. His message was simple yet profound: peace is available to all through mindfulness, ethical conduct, and wisdom.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Parinirvana */}
        <section className="py-28 md:py-40 bg-surface">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-2xl mx-auto text-center">
              <Icon name="spa" className="text-primary text-6xl mb-8" />
              <h2 className="font-headline text-4xl md:text-5xl mb-8">The Final Passing</h2>
              <p className="text-xl text-on-surface-variant italic mb-12">"Be lamps unto yourselves. Work out your own salvation with diligence."</p>
              <p className="text-lg leading-relaxed text-on-surface-variant">
                At the age of 80, in Kushinagar, the Buddha entered Parinirvana—the final liberation. He left behind a legacy of compassion and a practical path for humanity to free itself from suffering. His life remains a testament to the infinite potential of the human spirit.
              </p>
            </div>
          </div>
        </section>
    </>
  );
}
