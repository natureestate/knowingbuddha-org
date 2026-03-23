export function MissionSection() {
  return (
    <section className="py-20 md:py-32 bg-surface">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-5">
            <h2 className="font-headline text-3xl md:text-4xl leading-snug text-on-surface mb-8">
              Upholding the Dignity of the Great Teacher
            </h2>
            <div className="w-20 h-1 bg-primary mb-8" />
          </div>

          <div className="md:col-span-7 flex flex-col gap-8">
            <p className="font-headline text-xl md:text-2xl text-on-surface-variant leading-relaxed italic">
              "Buddha is not a decoration, nor a symbol for commercial gain.
              Buddha is the father of our religion, the light of wisdom that
              guides humanity."
            </p>

            <p className="text-base md:text-lg text-on-surface-variant leading-loose font-light">
              The Knowing Buddha Organization (KBO) was founded with a clear
              vision: to bring back the right understanding of how to treat
              Buddha's images with respect. We believe that true peace begins
              with respect—for ourselves, for others, and for the symbols of
              spiritual liberation.
            </p>

            <div className="grid grid-cols-2 gap-8 md:gap-12 mt-8">
              <div>
                <h4 className="font-bold text-primary mb-2">Respect</h4>
                <p className="text-sm text-on-surface-variant">
                  Promoting the proper use of Buddha's image across the globe.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-primary mb-2">Education</h4>
                <p className="text-sm text-on-surface-variant">
                  Sharing the authentic teachings and life of the Siddhartha
                  Gautama.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
