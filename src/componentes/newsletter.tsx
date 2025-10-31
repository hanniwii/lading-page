import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  return (
    <section className="py-16 lg:py-24 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-primary rounded-3xl p-8 lg:p-12 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground text-balance">
            Únete a nuestra comunidad
          </h2>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto text-pretty leading-relaxed">
            Recibe consejos exclusivos de skincare, ofertas especiales y sé la primera en conocer nuestros nuevos
            productos
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4">
            <Input
              type="email"
              placeholder="Tu correo electrónico"
              className="bg-primary-foreground text-foreground border-0 flex-1"
            />
            <Button
              type="submit"
              variant="secondary"
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              Suscribirse
            </Button>
          </form>
          <p className="text-sm text-primary-foreground/70">Al suscribirte, aceptas nuestra política de privacidad</p>
        </div>
      </div>
    </section>
  )
}
