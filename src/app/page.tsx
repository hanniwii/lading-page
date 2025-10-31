import { Header } from "@/componentes/header"
import { Hero } from "@/componentes/hero"
import { Philosophy } from "@/componentes/philosophy"
import { Products } from "@/componentes/products"
import { Benefits } from "@/componentes/benefits"
import { ProductGallery } from "@/componentes/product-gallery"
import { Ingredients } from "@/componentes/ingredients"
import { Testimonials } from "@/componentes/testimonials"
import { Newsletter } from "@/componentes/newsletter"
import { Footer } from "@/componentes/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Philosophy />
      <Products />
      <Benefits />
      <ProductGallery />
      <Ingredients />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  )
}
