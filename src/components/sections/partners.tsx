import Image from 'next/image';

const partners = [
  { name: "QuantumLeap", hint: "abstract tech logo" },
  { name: "NovaDeFi", hint: "futuristic finance logo" },
  { name: "PixelVerse", hint: "gaming logo" },
  { name: "ChainGuard", hint: "security shield logo" },
  { name: "Vertex Labs", hint: "geometric minimal logo" },
];

export default function Partners() {
  return (
    <section id="partners" className="py-20 md:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            Our Partners & Integrations
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            We're proud to collaborate with leading platforms and protocols in the Web3 ecosystem.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 items-center justify-center gap-8 sm:grid-cols-3 md:grid-cols-5">
          {partners.map((partner) => (
            <div key={partner.name} className="flex justify-center grayscale transition hover:grayscale-0">
              <Image
                src={`https://picsum.photos/160/40?grayscale&random=${partner.name}`}
                alt={`${partner.name} logo`}
                width={160}
                height={40}
                className="object-contain"
                data-ai-hint={partner.hint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
