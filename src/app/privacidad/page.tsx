import { Header } from "@/componentes/header"
import { Footer } from "@/componentes/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <Link href="/">
            <Button variant="ghost" className="mb-8 group">
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Volver al inicio
            </Button>
          </Link>

          <div className="space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-balance">Política de Privacidad</h1>
              <p className="text-muted-foreground">Última actualización: 19 de octubre de 2025</p>
            </div>

            <div className="prose prose-lg max-w-none space-y-6">
              <section className="space-y-4">
                <h2 className="text-2xl font-serif font-semibold text-foreground">1. Introducción</h2>
                <p className="text-muted-foreground leading-relaxed">
                  En Lumière Skincare, propiedad de Zaidy Itzamara Cruz Santiago, nos comprometemos a proteger tu privacidad y tus datos personales. 
                  Esta política de privacidad explica cómo recopilamos, usamos, compartimos y protegemos tu información personal cuando visitas 
                  nuestro sitio web o utilizas nuestros servicios.
                </p>
                <p className="text-muted-foreground leading-relaxed">
              <strong>Lumière Skincare</strong> asume el compromiso de salvaguardar su información personal, garantizando que ésta será
                  utilizada únicamente para los fines descritos en este documento, de manera responsable, confidencial y conforme a la legislación vigente.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif font-semibold text-foreground">2. Información que Recopilamos</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Recopilamos diferentes tipos de información para proporcionarte y mejorar nuestros servicios:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li className="leading-relaxed">
                    <strong className="text-foreground">Información de contacto:</strong> nombre, dirección de correo
                    electrónico, número de teléfono y dirección postal
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-foreground">Información de cuenta:</strong> nombre de usuario, contraseña y
                    preferencias
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-foreground">Información de pago:</strong> datos de tarjeta de crédito o
                    débito (procesados de forma segura por nuestros proveedores de pago)
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-foreground">Información de navegación:</strong> dirección IP, tipo de
                    navegador, páginas visitadas y tiempo de permanencia
                  </li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif font-semibold text-foreground">3. Cómo Usamos tu Información</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Utilizamos la información recopilada para los siguientes propósitos:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li className="leading-relaxed">Procesar y gestionar tus pedidos</li>
                  <li className="leading-relaxed">Comunicarnos contigo sobre tus compras y consultas</li>
                  <li className="leading-relaxed">
                    Enviarte información sobre productos, ofertas y promociones (con tu consentimiento)
                  </li>
                  <li className="leading-relaxed">Mejorar nuestros productos y servicios</li>
                  <li className="leading-relaxed">Personalizar tu experiencia en nuestro sitio web</li>
                  <li className="leading-relaxed">Cumplir con obligaciones legales y regulatorias</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif font-semibold text-foreground">4. Compartir tu Información</h2>
                <p className="text-muted-foreground leading-relaxed">
                  No vendemos ni alquilamos tu información personal a terceros. Podemos compartir tu información con las
                  siguientes entidades:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li className="leading-relaxed">
                    <strong className="text-foreground">Proveedores de servicios:</strong> empresas que nos ayudan a
                    operar nuestro negocio (procesamiento de pagos, envíos, marketing)
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-foreground">Autoridades legales:</strong> cuando sea requerido por ley o
                    para proteger nuestros derechos
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-foreground">Socios comerciales:</strong> con tu consentimiento explícito
                  </li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif font-semibold text-foreground">5. Seguridad de los Datos</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger tu información
                  personal contra acceso no autorizado, alteración, divulgación o destrucción. Esto incluye:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li className="leading-relaxed">Encriptación SSL/TLS para todas las transmisiones de datos</li>
                  <li className="leading-relaxed">Almacenamiento seguro de datos en servidores protegidos</li>
                  <li className="leading-relaxed">
                    Acceso limitado a información personal solo para personal autorizado
                  </li>
                  <li className="leading-relaxed">Auditorías de seguridad regulares</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif font-semibold text-foreground">6. Tus Derechos</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Tienes los siguientes derechos respecto a tu información personal:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li className="leading-relaxed">
                    <strong className="text-foreground">Acceso:</strong> solicitar una copia de la información que
                    tenemos sobre ti
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-foreground">Rectificación:</strong> corregir información inexacta o
                    incompleta
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-foreground">Eliminación:</strong> solicitar la eliminación de tu información
                    personal
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-foreground">Oposición:</strong> oponerte al procesamiento de tu información
                  </li>
                  <li className="leading-relaxed">
                    <strong className="text-foreground">Portabilidad:</strong> recibir tu información en un formato
                    estructurado
                  </li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif font-semibold text-foreground">7. Cookies</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Utilizamos cookies y tecnologías similares para mejorar tu experiencia en nuestro sitio web. Las
                  cookies nos ayudan a recordar tus preferencias, analizar el tráfico del sitio y personalizar el
                  contenido. Puedes gestionar tus preferencias de cookies en la configuración de tu navegador.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif font-semibold text-foreground">8. Cambios a esta Política</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Podemos actualizar esta política de privacidad periódicamente para reflejar cambios en nuestras
                  prácticas o por razones legales. Te notificaremos sobre cambios significativos publicando la nueva
                  política en nuestro sitio web y actualizando la fecha de "última actualización".
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif font-semibold text-foreground">9. Contacto</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Si tienes preguntas sobre esta política de privacidad o sobre cómo manejamos tu información personal,
                  puedes contactarnos en:
                </p>
                <div className="bg-secondary/50 p-6 rounded-lg space-y-2">
                  <p className="text-foreground">
                    <strong>Email:</strong> privacidad@lumiere-skincare.com
                  </p>
                  <p className="text-foreground">
                    <strong>Teléfono:</strong> +9 800 123 456
                  </p>
                  <p className="text-foreground">
                    <strong>Dirección:</strong> Calle Principal 123, cp 77539 Cancún Quintana Roo, México.
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
