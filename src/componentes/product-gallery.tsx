import Image from "next/image"

export function ProductGallery() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-center">
          {/* Left image - Serum bottle */}
          <div className="rounded-3xl overflow-hidden bg-neutral-100 aspect-[3/4] relative">
            <Image src="/images/serum.jpeg" 
            alt="Serum en frasco ámbar" 
            fill className="object-cover" />
          </div>

          {/* Center image - Cream jar (larger) */}
          <div className="rounded-3xl overflow-hidden bg-neutral-100 aspect-[3/4] relative">
            <Image src="/images/crema.jpg" 
            alt="Crema facial premium" 
            fill className="object-cover" />
          </div>

          {/* Right image - Product collection */}
          <div className="rounded-3xl overflow-hidden bg-neutral-100 aspect-[3/4] relative">
            <Image
              src="/images/Spray.jpg"
              alt="Producto natural"
              fill className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
