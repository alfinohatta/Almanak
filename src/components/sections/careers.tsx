import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Careers() {
  return (
    <section id="careers" className="py-20 md:py-32">
      <div className="container mx-auto max-w-7xl px-4 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
          Join Our Team
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
          We are always looking for passionate and talented individuals to help us build the future of autonomous finance. If you are an expert in AI, blockchain, or data science, we'd love to hear from you.
        </p>
        <Button size="lg" className="mt-8" asChild>
          <Link href="mailto:careers@almanak.example.com">View Open Positions</Link>
        </Button>
      </div>
    </section>
  );
}
