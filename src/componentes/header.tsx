import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="text-xl lg:text-2xl font-serif font-semibold text-foreground">
            Lumière
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#productos" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Productos
            </Link>
            <Link href="#beneficios" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Beneficios
            </Link>
            <Link href="#testimonios" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Testimonios
            </Link>
            <Link href="/privacidad" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacidad
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Button className="hidden md:inline-flex bg-primary text-primary-foreground hover:bg-primary/90">
              Comprar Ahora
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
