import { createFileRoute } from "@tanstack/react-router";
import { Icon } from "~/components/icon";

export const Route = createFileRoute("/get-involved")({
  component: GetInvolvedPage,
  head: () => ({
    meta: [{ title: "Get Involved & Support Us | Knowing Buddha" }],
  }),
});

const socialLinks = [
  { icon: "share", label: "Facebook" },
  { icon: "video_library", label: "YouTube" },
  { icon: "photo_camera", label: "Instagram" },
  { icon: "alternate_email", label: "Twitter" },
] as const;

const impacts = [
  { num: "01", title: "10,000+ Minds Awakened", desc: "Students and tourists reached through our global awareness workshops and digital seminars." },
  { num: "02", title: "100+ Misuse Cases Addressed", desc: "Successful removals of Buddha images from bars, commercial branding, and inappropriate products." },
  { num: "03", title: "42 Countries Represented", desc: "Our message has resonated across borders, creating a global network of sacred guardians." },
] as const;

const faqs = [
  { q: "How are my donations managed?", a: "Financial integrity is paramount. All donations are handled by the Knowing Buddha Organization, a registered non-profit. 90% of all funds go directly to our core mission activities: education, advocacy, and legal protection of the Buddha's image." },
  { q: "Can I donate items instead of money?", a: "Currently, we prioritize monetary donations to maintain flexibility in our global campaigns. However, we do accept professional pro-bono services such as legal aid, media placement, and translation." },
  { q: "Is my donation tax-deductible?", a: "Tax-deductibility depends on your country of residence. Please consult our regional chapters or your local tax advisor for specific details regarding international giving." },
] as const;

function GetInvolvedPage() {
  return (
    <>
      {/* Hero */}
        <section className="relative h-[70vh] md:h-[870px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img alt="Serene Buddha statue in golden light" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYDJZ88TsWGVIwvgrorX8V2Hr3Db5wzIgYgd95Oo3XkPGe2vkc8XZQ6CwaziHfcRpLsqNzYQ1sCA8G-A6VvsBqPEQccvlRab-4r8SINVRD3oWKkSnkOkfOyR_EwDZrnsKetPzBSv3My_BK90o-YGVphYHUQ6dzXp9FUnMEcrpyg4EsBH2g_0niz4BwKgt33aXYuW6ZTupSzwBcLDvedg5bIXMq4vmo-aQmhtp9nm9xNuuA_GbZbriV-mHkw4WkbdV8leqj8cXeOwGy" />
            <div className="absolute inset-0 bg-linear-to-r from-background via-background/40 to-transparent" />
          </div>
          <div className="relative z-10 px-6 md:px-24 max-w-4xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-xs tracking-widest uppercase mb-8">Sacred Advocacy</span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-headline font-light leading-tight text-on-surface mb-8">
              Support Our <br /> <i className="font-headline italic">Mission</i>
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant font-light leading-relaxed max-w-xl mb-12">
              Buddha is the Father of millions. His image is not a decoration. Help us restore the respect and dignity that the sacred image of Buddha deserves globally.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-primary text-on-primary px-10 py-4 rounded-lg font-semibold tracking-wide hover:bg-primary-container transition-all cursor-pointer">Make a Contribution</button>
              <button className="flex items-center gap-3 text-primary font-semibold hover:gap-5 transition-all cursor-pointer">
                View Our Impact <Icon name="arrow_forward" />
              </button>
            </div>
          </div>
        </section>

        {/* Ways to Contribute */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16 md:mb-20">
              <h2 className="text-4xl font-headline font-light mb-6">Ways to Contribute</h2>
              <p className="text-on-surface-variant text-lg">Every action strengthens the global awareness of Buddha's true essence.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-7 bg-surface-container-lowest p-8 md:p-16 rounded-xl flex flex-col justify-between group hover:shadow-[0_40px_60px_-15px_rgba(27,28,28,0.05)] transition-all">
                <div>
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-10">
                    <Icon name="volunteer_activism" className="text-3xl" />
                  </div>
                  <h3 className="text-3xl font-headline mb-6">Donate</h3>
                  <p className="text-on-surface-variant leading-relaxed text-lg mb-8 max-w-md">
                    Your funds directly power our legal advocacy against the commercial misuse of Buddha images and fund educational programs.
                  </p>
                </div>
                <button className="self-start text-primary font-bold border-b-2 border-primary/20 hover:border-primary transition-all pb-1 uppercase tracking-widest text-sm cursor-pointer">Contribute Now</button>
              </div>
              <div className="md:col-span-5 bg-surface-container-lowest p-8 md:p-16 rounded-xl hover:shadow-[0_40px_60px_-15px_rgba(27,28,28,0.05)] transition-all">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-10">
                  <Icon name="handshake" className="text-3xl" />
                </div>
                <h3 className="text-3xl font-headline mb-6">Volunteer</h3>
                <p className="text-on-surface-variant leading-relaxed mb-10">
                  Offer your skills in translation, digital marketing, or legal research to help us scale our global reach.
                </p>
                <a href="#" className="flex items-center gap-2 text-primary font-bold tracking-widest text-sm uppercase group">
                  Apply to Join <Icon name="arrow_right_alt" className="group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
              <div className="md:col-span-12 bg-primary text-on-primary p-8 md:p-20 rounded-xl relative overflow-hidden">
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                  <div className="max-w-lg">
                    <h3 className="text-3xl md:text-4xl font-headline font-light mb-6">Spread the Word</h3>
                    <p className="text-on-primary/80 text-lg leading-relaxed">
                      Change begins with understanding. Share our guidelines and join the conversation on social media.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full md:w-auto">
                    {socialLinks.map((s) => (
                      <a key={s.label} href="#" className="aspect-square bg-white/10 rounded-lg flex flex-col items-center justify-center hover:bg-white/20 transition-all p-4">
                        <Icon name={s.icon} className="text-2xl mb-2" />
                        <span className="text-xs uppercase tracking-widest">{s.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
                <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-primary-container rounded-full blur-[100px] opacity-30" />
              </div>
            </div>
          </div>
        </section>

        {/* Our Impact */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-surface">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-20 items-center">
            <div className="w-full md:w-1/2 relative">
              <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl">
                <img alt="Student learning about Buddhist culture" className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRV645diYcCd62plIi35q_jq17APE_3fGh6LBMfRjc2My1WLdcCAwc952UyLfS7bKA649YlGwV8AOxLg3OpJ8PO291rOUgizDqPbL8s-NLMdpJxMzYMM0U03iOIVEDa8O_43AX91o_rigen2yXcFwar3TBm8ftx3NI1mswcbqnVrnShPcOCv68EfnaypSLIlp-EskdVcw8qbCuPDrEJVEApcniyGE-KoDuJBFvdirfOSVIOqjbxhXfvtgtY_1XPSS6zYvP7u_rHNho" />
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-tertiary-fixed rounded-full -z-10" />
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-surface-container-high rounded-full -z-10" />
            </div>
            <div className="w-full md:w-1/2">
              <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Our Global Impact</span>
              <h2 className="text-4xl md:text-5xl font-headline font-light mb-12 leading-tight">Quantifying Change</h2>
              <div className="space-y-12">
                {impacts.map((i) => (
                  <div key={i.num} className="flex items-start gap-8">
                    <span className="text-5xl font-headline text-primary opacity-30">{i.num}</span>
                    <div>
                      <h4 className="text-xl md:text-2xl font-headline mb-2 italic">{i.title}</h4>
                      <p className="text-on-surface-variant">{i.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-surface-container-low">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-headline font-light mb-16 text-center">Frequently Asked Questions</h2>
            <div className="space-y-8">
              {faqs.map((f) => (
                <div key={f.q} className="bg-surface-container-lowest p-6 md:p-8 rounded-lg">
                  <h4 className="text-lg md:text-xl font-headline mb-4 flex justify-between items-center">
                    {f.q}
                    <Icon name="expand_more" className="text-primary shrink-0 ml-4" />
                  </h4>
                  <p className="text-on-surface-variant leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20 md:py-32 px-6 md:px-12 bg-surface">
          <div className="max-w-5xl mx-auto text-center">
            <div className="w-20 h-20 bg-secondary-container rounded-full flex items-center justify-center mx-auto mb-10 text-on-secondary-container">
              <Icon name="mail" className="text-4xl" />
            </div>
            <h2 className="text-4xl md:text-5xl font-headline font-light mb-8">Join the Community</h2>
            <p className="text-xl text-on-surface-variant font-light max-w-2xl mx-auto mb-16">
              Stay connected with our latest initiatives, success stories, and educational resources.
            </p>
            <form className="max-w-lg mx-auto flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input className="flex-1 bg-surface-container-high border-none focus:ring-0 px-6 py-4 rounded-lg placeholder:text-on-surface-variant/50 outline-none" placeholder="Email Address" type="email" />
              <button className="bg-on-surface text-surface px-10 py-4 rounded-lg font-bold tracking-widest uppercase text-sm hover:bg-primary transition-colors cursor-pointer">Subscribe</button>
            </form>
          </div>
        </section>
    </>
  );
}
