import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Lissie_3",
    role: "Cliente desde 2023",
    content: "Mi piel nunca se ha visto mejor. Los productos son increíbles y los resultados son reales.",
    rating: 5,
    image: "/sa.jpg",
  },
  {
    name: "Honney00",
    role: "Cliente desde 2022",
    content: "Finalmente encontré productos que funcionan para mi piel sensible. 100% recomendado.",
    rating: 5,
    image: "/ella.jpg",
  },
  {
    name: "K1m_",
    role: "Cliente desde 2023",
    content: "La calidad es excepcional y el servicio al cliente es maravilloso. Volveré a comprar.",
    rating: 5,
    image: "/toki.jpg",
  },
]

export function Testimonials() {
  return (
    <section id="testimonios" className="py-16 lg:py-24 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 text-balance">
            Lo que dicen nuestras clientas
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Miles de personas confían en Lumière para el cuidado de su piel
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border bg-card">
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-card-foreground leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-3 pt-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
