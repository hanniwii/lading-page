import { Sparkles, Leaf, Heart, Shield } from "lucide-react"

const benefits = [
  {
    icon: Sparkles,
    title: "Resultados Visibles",
    description: "Mejora visible en la textura y luminosidad de tu piel en solo 2 semanas",
  },
  {
    icon: Leaf,
    title: "100% Natural",
    description: "Ingredientes orgánicos y sostenibles, libres de químicos agresivos",
  },
  {
    icon: Heart,
    title: "Dermatológicamente Probado",
    description: "Testado clínicamente y aprobado por dermatólogos expertos",
  },
  {
    icon: Shield,
    title: "Cruelty Free",
    description: "Nunca probamos en animales. Certificado por organizaciones internacionales",
  },
]

export function Benefits() {
  return (
    <section id="beneficios" className="py-16 lg:py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 text-balance">
            ¿Por qué elegir Lumière?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Compromiso con la calidad, la naturaleza y tu bienestar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div key={index} className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="font-semibold text-lg">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
