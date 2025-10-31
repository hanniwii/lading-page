import Image from "next/image"

export function Philosophy() {
  return (
    <section className="py-20 bg-[#f5f1ed]">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="space-y-6">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#2d3319] leading-tight">
              Belleza que respeta tu esencia
            </h2>
            <div className="space-y-4 text-[#5a5a5a] text-lg leading-relaxed">
              <p>
                Cada fórmula es un tributo a la sabiduría ancestral y la ciencia moderna. Seleccionamos ingredientes
                botánicos de la más alta calidad, cultivados de forma sostenible y procesados con tecnología de
                vanguardia.
              </p>
              <p>
                Nuestra filosofía es simple: menos es más. Sin parabenos, sin sulfatos, sin promesas vacías. Solo
                resultados reales que puedes ver y sentir.
              </p>
            </div>
          </div>
          <div className="relative h-[400px] md:h-[500px]">
            <Image
              src="/images/Nourish & Revitalize_ Natural Skin Boost.jpg"
              alt="Aloe vera natural con pétalos de flores"
              fill
              className="object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
