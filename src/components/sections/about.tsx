import Image from "next/image";
import { Layers, CircleCheckBig } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 md:grid-cols-2">
        <div className="group relative order-2 h-full min-h-[350px] [perspective:1500px] md:order-1 md:min-h-[500px]">
           <div className="absolute inset-8 z-0 rounded-full bg-primary/5 blur-3xl transition-all duration-500 group-hover:inset-4" />
          <Image
            src="https://picsum.photos/800/700"
            alt="3D representation of financial data"
            width={800}
            height={700}
            className="relative z-10 rounded-2xl object-cover shadow-2xl transition-all duration-500 [transform:rotateY(-25deg)_rotateX(10deg)] group-hover:[transform:rotateY(0)_rotateX(0)_scale(1.1)]"
            data-ai-hint="3d financial data"
          />
           <div className="absolute -bottom-6 -right-6 z-20 hidden md:block">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-500 [transform:translateZ(50px)] group-hover:scale-125 group-hover:[transform:translateZ(80px)]">
                <Layers className="h-10 w-10" />
            </div>
           </div>
        </div>
        <div className="order-1 space-y-8 md:order-2">
          <div className="space-y-4">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
              Pioneering the Future of Autonomous Finance
            </h2>
            <p className="text-xl text-muted-foreground">
              Almanak was founded on the principle that the future of finance is autonomous, intelligent, and accessible. We are a team of Web3 pioneers, data scientists, and AI experts dedicated to building the infrastructure for the next generation of financial strategies.
            </p>
          </div>
          <ul className="space-y-5 text-lg">
            <li className="flex items-start">
              <CircleCheckBig className="mr-4 mt-1 h-7 w-7 flex-shrink-0 text-primary" />
              <span>
                <strong>Our Mission:</strong> To democratize institutional-grade financial tools by leveraging AI and agent-based modeling for superior performance and security.
              </span>
            </li>
            <li className="flex items-start">
              <CircleCheckBig className="mr-4 mt-1 h-7 w-7 flex-shrink-0 text-primary" />
              <span>
                <strong>Our Vision:</strong> A decentralized economy where anyone can deploy sophisticated, AI-driven strategies to achieve their financial goals in DeFi and gaming.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
