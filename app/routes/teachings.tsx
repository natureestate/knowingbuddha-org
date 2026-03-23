import { createFileRoute } from "@tanstack/react-router";
import { Icon } from "~/components/icon";

export const Route = createFileRoute("/teachings")({
  component: TeachingsPage,
  head: () => ({
    meta: [{ title: "Core Teachings & Meditation | Knowing Buddha" }],
  }),
});

const truths = [
  { num: "01", pali: "Dukkha", label: "The Truth of Suffering", icon: "psychology", desc: '"Existence is permeated by suffering, dissatisfaction, and the inherent transience of all things."', span: "md:col-span-7", style: "bg-surface-container-lowest" },
  { num: "02", pali: "Samudaya", label: "The Truth of Origin", icon: "link", desc: "Craving and attachment are the roots of our perpetual dissatisfaction. To understand suffering, we must look at its cause.", span: "md:col-span-5", style: "bg-primary text-on-primary" },
  { num: "03", pali: "Nirodha", label: "The Truth of Cessation", icon: "ac_unit", desc: "There is an end to suffering. By extinguishing craving and ignorance, one achieves Nibbana—perfect liberation.", span: "md:col-span-5", style: "bg-surface-container-lowest" },
  { num: "04", pali: "Magga", label: "The Truth of the Path", icon: "directions_walk", desc: "The Noble Eightfold Path is the practical guide: Right View, Resolve, Speech, Action, Livelihood, Effort, Mindfulness, and Concentration.", span: "md:col-span-7", style: "bg-surface-container-highest border-l-4 border-primary" },
] as const;

const meditationSteps = [
  { icon: "airline_seat_recline_extra", title: "Posture of Ease", desc: "Sit comfortably with a straight back. Relax your shoulders and rest your hands gently on your lap." },
  { icon: "air", title: "Anchor the Breath", desc: "Focus on the sensation of air entering and leaving the nostrils or the rising and falling of the abdomen." },
  { icon: "visibility", title: "Gentle Return", desc: "When the mind wanders, simply notice the thought without judgment and gently bring your focus back to the breath." },
] as const;

function TeachingsPage() {
  return (
    <>
      {/* Hero */}
        <section className="relative h-[70vh] md:h-[819px] flex items-center overflow-hidden bg-surface">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-linear-to-r from-surface via-surface/40 to-transparent z-10" />
            <img className="w-full h-full object-cover opacity-60" alt="Soft morning light illuminating a stone Buddha statue in a forest" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJxHIyk-dSf85wfksQg0dMM-h-v6woHVAIxSzDb1C8vXjHrnNsVh2FnT4ffxWrlhUbqTz08e6C10-M84WI2Az4U_dgngf5--1j6gC6U8Gjp4IDS7RBoy6kX6cgEhV5DpPDXbsC-M6ADzRE8KlZKetKrp5mE_UQL-B90X3gmvdXMmr1D58ygy7aehQzKZi5sDYbgZnfiYnKTxQZpwzvZem-cc3pUMtO_BXf59QcnHpNFQt8TcbCj9kWEe_4aJylh699Kbt6gKV7BgUa" />
          </div>
          <div className="container mx-auto px-6 md:px-12 relative z-20">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-1 mb-6 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest uppercase">Ancient Wisdom</span>
              <h1 className="text-5xl md:text-7xl font-headline text-on-surface leading-tight mb-8">
                The Path to <br /><span className="italic text-primary">Enlightenment</span>
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant font-light leading-relaxed mb-12 max-w-xl">
                Discover the core principles of Buddhism—a timeless map for navigating the complexities of human existence and finding lasting inner peace.
              </p>
            </div>
          </div>
        </section>

        {/* Four Noble Truths */}
        <section className="py-20 md:py-32 bg-surface-container-low">
          <div className="container mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-headline mb-6">The Four Noble Truths</h2>
                <p className="text-on-surface-variant text-lg">The foundational framework of the Buddha's teachings, addressing the nature of suffering and the definitive way to transcend it.</p>
              </div>
              <div className="text-primary font-headline italic text-2xl tracking-tighter shrink-0">Cattāri Ariyasaccāni</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {truths.map((t) => {
                const isPrimary = t.style.includes("bg-primary");
                return (
                  <div key={t.pali} className={`${t.span} group relative overflow-hidden rounded-xl p-8 md:p-10 shadow-sm ${t.style}`}>
                    <div className="flex justify-between items-start mb-12">
                      <span className={`text-5xl md:text-6xl font-headline ${isPrimary ? "opacity-20" : "text-primary/10 group-hover:text-primary/20 transition-colors"}`}>{t.num}</span>
                      <Icon name={t.icon} className={`text-3xl ${isPrimary ? "text-on-primary" : "text-primary"}`} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-headline mb-4">{t.pali}</h3>
                    <p className={`font-medium mb-6 uppercase tracking-widest text-xs ${isPrimary ? "text-primary-fixed" : "text-primary"}`}>{t.label}</p>
                    <p className={`leading-relaxed text-lg ${isPrimary ? "text-on-primary/80" : "text-on-surface-variant"} ${t.num === "01" ? "italic" : ""}`}>{t.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Meditation */}
        <section className="py-20 md:py-32 bg-surface">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
              <div className="relative">
                <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                <div className="relative overflow-hidden rounded-lg shadow-2xl">
                  <img className="w-full aspect-4/5 object-cover hover:scale-105 transition-transform duration-1000" alt="Minimalist meditation room" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1Yxc7_Ry6oFVR5syGjqYfpqnJCVhWxzrM9EfH-qo2UPSCOyQOWjyOf_r5zrEMHZolBq7BMKJoFG2fIpeJ-q-zHEHuW2-ntkb-VEBVETSUr54lv99D1783vzzAMnnjjmQmmKBTGaSq_xO5V_p2B5QN1InYcjws7_iJUl4L6AJIhqB5tV5MraC7VgthLujDFtZf9AdiMoL-BwmOEsfW-uZvSU66nZUZvlUwwaOPJjOnOZfuFAaQB6bFRc4SvdjtLuJtxnxaEnBn-3SI" />
                </div>
                <div className="absolute -bottom-8 -right-8 bg-surface-container-lowest p-6 md:p-8 shadow-xl rounded-xl max-w-xs border border-outline-variant/10 hidden md:block">
                  <Icon name="format_quote" className="text-primary mb-4" filled />
                  <p className="text-on-surface font-headline italic text-lg leading-relaxed">"Breathing in, I calm body and mind. Breathing out, I smile."</p>
                  <div className="mt-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">— Thich Nhat Hanh</div>
                </div>
              </div>
              <div className="flex flex-col space-y-10">
                <div>
                  <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Practice & Stillness</span>
                  <h2 className="text-4xl md:text-5xl font-headline mb-8 leading-tight">Anapanasati:<br />The Art of Breathing</h2>
                  <p className="text-on-surface-variant text-lg leading-relaxed">
                    Mindfulness of breathing is the core of Buddhist meditation. It is not about controlling the breath, but about observing it with gentle, non-judgmental awareness.
                  </p>
                </div>
                <div className="space-y-8">
                  {meditationSteps.map((s) => (
                    <div key={s.title} className="flex gap-6 items-start">
                      <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center shrink-0">
                        <Icon name={s.icon} className="text-primary" />
                      </div>
                      <div>
                        <h4 className="font-bold mb-2">{s.title}</h4>
                        <p className="text-on-surface-variant text-sm leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="mb-20 px-6 md:px-12">
          <div className="max-w-screen-2xl mx-auto rounded-3xl bg-secondary-container/20 p-12 md:p-20 flex flex-col items-center text-center relative overflow-hidden">
            <h2 className="text-3xl md:text-4xl font-headline mb-6">Receive Weekly Insights</h2>
            <p className="text-on-surface-variant max-w-lg mb-10">Deepen your understanding with curated teachings from the Tripitaka and practical mindfulness tips.</p>
            <div className="w-full max-w-md flex bg-surface-container-lowest p-2 rounded-full shadow-lg border border-outline-variant/20">
              <input className="bg-transparent border-none focus:ring-0 grow px-6 text-on-surface outline-none" placeholder="Your email address" type="email" />
              <button className="bg-primary text-on-primary px-6 md:px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform cursor-pointer">Subscribe</button>
            </div>
          </div>
        </section>
    </>
  );
}
