import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const products = [
  {
    name: "Sérum Vitamina C",
    description: "Ilumina y unifica el tono de tu piel",
    price: "$45",
    image: "/serumm.jpg",
  },
  {
    name: "Crema Hidratante",
    description: "Hidratación profunda 24 horas",
    price: "$38",
    image: "/cream.jpg",
  },
  {
    name: "Limpiador Facial",
    description: "Limpieza suave y efectiva",
    price: "$28",
    image: "/limpiador.jpg",
  },
  {
    name: "Mascarilla Nocturna",
    description: "Regeneración mientras duermes",
    price: "$42",
    image: "/nocturna.jpg",
  },
]

export function Products() {
  return (
    <section id="productos" className="py-16 lg:py-24 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 text-balance">Nuestra Colección</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Productos cuidadosamente formulados con ingredientes naturales de la más alta calidad
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow duration-300 border-border bg-card">
              <CardContent className="p-0">
                <div className="relative aspect-square overflow-hidden rounded-t-lg bg-muted">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-semibold text-lg text-card-foreground">{product.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xl font-bold text-primary">{product.price}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                    >
                      Agregar
                    </Button>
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
