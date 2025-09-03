import Image from "next/image";

export default function Events() {
  return (
    <section id="events" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 md:grid-cols-2">
        <div className="space-y-6">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
            Join Us at Upcoming Events
            </h2>
            <p className="text-xl text-muted-foreground">
            Meet the Almanak team, learn more about our platform, and connect with the community at industry conferences, workshops, and hackathons around the world. Check back soon for our event schedule.
            </p>
        </div>
        <div className="group relative h-full min-h-[350px] [perspective:1500px]">
          <Image
            src="https://picsum.photos/800/600?random=event"
            alt="Crowd at a technology conference"
            width={800}
            height={600}
            className="rounded-2xl object-cover shadow-2xl transition-all duration-500 [transform:rotateY(25deg)_rotateX(-10deg)] group-hover:[transform:rotateY(0)_rotateX(0)_scale(1.1)]"
            data-ai-hint="tech conference"
          />
        </div>
      </div>
    </section>
  );
}
