import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, MoveRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden py-24 md:py-32">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 md:grid-cols-2">
        <div className="max-w-xl space-y-8">
          <h1 className="font-headline text-5xl font-extrabold tracking-tighter text-foreground sm:text-6xl md:text-7xl">
            Deploy AI Agents. Master Web3 Finance.
          </h1>
          <p className="text-xl text-muted-foreground md:text-2xl">
            Almanak empowers you to build, optimize, and deploy autonomous AI Financial Agents for DeFi and gaming. Turn complex strategies into profitable realities.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button size="lg" className="group" asChild>
              <Link href="#services">
                Explore Services <MoveRight className="ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="group" asChild>
              <Link href="#contact">
                Get In Touch <ArrowRight className="ml-2 transition-transform group-hover:rotate-[-45deg]" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="group relative flex h-full min-h-[350px] items-center justify-center [perspective:1500px] md:min-h-[500px]">
          <div className="absolute inset-0 z-0 rounded-full bg-primary/10 blur-3xl" />
          <Image
            src="https://picsum.photos/800/600"
            alt="3D render of AI Financial Agents"
            width={800}
            height={600}
            className="relative z-10 rounded-2xl object-cover shadow-2xl transition-all duration-500 [transform:rotateY(35deg)_rotateX(20deg)_translateZ(60px)] group-hover:[transform:rotateY(0)_rotateX(0)_scale(1.15)_translateZ(0)]"
            data-ai-hint="3d futuristic finance"
          />
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-background/60 to-transparent md:bg-gradient-to-r"></div>
        </div>
      </div>
    </section>
  );
}
