import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center">
      {/* Imagen de fondo */}
      <div className="absolute inset-0 z-0">
        <img
  src="/images/elegant-woman-applying-skincare-cream-natural-beau.jpg"
  alt="Skincare beauty"
  className="object-cover [object-position:50%_40%] w-full h-full"
  />
        {/* Overlay oscuro para mejorar legibilidad del texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Contenido */}
      <div className="container mx-auto max-w-6xl px-4 relative z-10">
        <div className="max-w-2xl space-y-8">
          <div className="inline-block px-4 py-2 bg-accent/80 backdrop-blur-sm rounded-full text-sm text-accent-foreground mb-4">
            ✨ Nuevo: Sérum de Vitamina C
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-balance leading-tight text-white">
            Cuidado natural para
            <br />
            <span className="text-accent">una piel radiante</span>
          </h1>

          <p className="text-lg md:text-xl text-white/90 text-pretty leading-relaxed">
            Descubre nuestra línea de productos de skincare formulados con ingredientes naturales para revelar la
            belleza natural de tu piel
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-4 pt-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 group">
              Explorar Productos
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
            >
              Ver Rutinas
            </Button>
          </div>
        </div>
      </div>
    </section>
    // </CHANGE>
  )
}
