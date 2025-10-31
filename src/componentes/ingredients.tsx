import Image from "next/image"

export function Ingredients() {
  const ingredients = [
    {
      name: "Aloe Vera",
      description: "Calma e hidrata profundamente",
      image: "/images/DeWatermark.ai_1761083790789.jpeg",
      query: "fresh aloe vera plant close up natural skincare ingredient",
    },
    {
      name: "Ácido Hialurónico",
      description: "Retiene 1000x su peso en agua",
      image: "/images/wmremove-transformed.jpeg",
      query: "hyaluronic acid serum droplet water molecule skincare",
    },
    {
      name: "Vitamina C",
      description: "Ilumina y protege del daño",
      image: "/images/descarga (1).jpg",
      query: "fresh orange slices vitamin c natural skincare ingredient",
    },
    {
      name: "Té Verde",
      description: "Antioxidante natural potente",
      image: "/images/DeWatermark.ai_1761084579186.jpeg",
      query: "fresh green tea leaves natural antioxidant skincare ingredient",
    },
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Ingredientes Estrella</h2>
          <p className="text-lg text-muted-foreground">Botanicals seleccionados por su eficacia comprobada</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ingredients.map((ingredient) => (
            <div
              key={ingredient.name}
              className="bg-card rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-muted">
                <Image
                  src={ingredient.image || "/placeholder.svg"}
                  alt={ingredient.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-serif text-2xl text-foreground mb-3">{ingredient.name}</h3>
              <p className="text-muted-foreground">{ingredient.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
