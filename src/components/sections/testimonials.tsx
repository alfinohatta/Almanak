import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    quote: "Almanak's agent-based modeling is a game-changer. We've uncovered alpha we never would have found with traditional backtesting.",
    name: "Alex Johnson",
    title: "Founder, Quantum Leap Capital",
    avatar: "AJ",
  },
  {
    quote: "The ability to rapidly prototype and deploy strategies has cut our development time by 80%. An indispensable tool for any serious DeFi team.",
    name: "Samantha Rao",
    title: "Head of Strategy, Nova DeFi",
    avatar: "SR",
  },
  {
    quote: "As a game developer, Almanak allows us to simulate and balance our in-game economy with incredible accuracy. It's saved us from costly mistakes.",
    name: "Ben Carter",
    title: "Lead Economist, PixelVerse",
    avatar: "BC",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
            Trusted by Innovators
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-xl text-muted-foreground">
            See what leading traders, funds, and developers are saying about Almanak.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group transform transition-all duration-300 hover:scale-105 hover:shadow-2xl [transform-style:preserve-3d] hover:[transform:rotateY(10deg)_rotateX(-10deg)]">
              <CardContent className="pt-8 [transform:translateZ(20px)]">
                <blockquote className="space-y-6">
                  <p className="text-xl italic">&ldquo;{testimonial.quote}&rdquo;</p>
                  <footer className="flex items-center gap-4">
                    <Avatar className="h-14 w-14 ring-4 ring-primary/20 transition-all duration-300 group-hover:ring-primary/40 [transform:translateZ(30px)] group-hover:scale-110">
                      <AvatarImage src={`https://i.pravatar.cc/64?u=${testimonial.name}`} />
                      <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-lg font-semibold">{testimonial.name}</p>
                      <p className="text-md text-muted-foreground">{testimonial.title}</p>
                    </div>
                  </footer>
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
