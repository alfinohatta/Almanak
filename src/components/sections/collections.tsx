import Image from "next/image";

const collections = [
  { name: "DeFi Arbitrage Bots", hint: "3d trading bot", imageId: "101" },
  { name: "Yield Farming Agents", hint: "futuristic farm illustration", imageId: "202" },
  { name: "Gaming Economy Managers", hint: "glowing geometric shapes", imageId: "303" },
];

export default function Collections() {
  return (
    <section id="collections" className="py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
            Curated Agent Collections
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-xl text-muted-foreground">
            Explore our collections of pre-built AI Financial Agents, designed by experts for a variety of market conditions and risk appetites. Find a foundation for your next winning strategy or deploy a proven model directly.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {collections.map((collection) => (
            <div key={collection.name} className="group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl [transform-style:preserve-3d] hover:[transform:rotateY(-15deg)_rotateX(10deg)_translateZ(30px)]">
              <Image
                src={`https://picsum.photos/seed/${collection.imageId}/600/400`}
                alt={`Image for ${collection.name}`}
                width={600}
                height={400}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint={collection.hint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 transition-all duration-300 [transform:translateZ(30px)] group-hover:[transform:translateZ(60px)]">
                <h3 className="text-3xl font-bold text-white font-headline">{collection.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
