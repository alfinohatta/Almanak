import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, Rocket, Scaling } from "lucide-react";

const services = [
  {
    icon: <Cpu className="h-12 w-12 text-primary" />,
    title: "Strategy Building",
    description: "Utilize our intuitive interface and SDK to design complex financial strategies from scratch. Define agent behaviors, risk parameters, and goals with unparalleled precision.",
  },
  {
    icon: <Scaling className="h-12 w-12 text-primary" />,
    title: "Strategy Optimization",
    description: "Leverage AI-powered agent-based modeling to backtest and optimize your strategies against real-world market data. Enhance profitability and identify vulnerabilities before deployment.",
  },
  {
    icon: <Rocket className="h-12 w-12 text-primary" />,
    title: "Strategy Deployment",
    description: "Seamlessly deploy your AI Financial Agents across multiple DeFi protocols and gaming ecosystems. Monitor performance in real-time and adapt to changing market conditions with ease.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
            A Powerful Toolkit for the Modern Strategist
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-xl text-muted-foreground">
            From ideation to execution, Almanak provides everything you need to succeed in the fast-paced world of Web3 finance.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="group flex flex-col items-center text-center transition-all duration-300 hover:shadow-2xl [transform-style:preserve-3d] hover:[transform:rotateY(-15deg)_rotateX(10deg)_translateZ(25px)]">
              <CardHeader>
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 transition-all duration-300 group-hover:scale-125 group-hover:bg-primary/25 [transform:translateZ(60px)] group-hover:[transform:translateZ(100px)]">
                  {service.icon}
                </div>
                <CardTitle className="mt-6 font-headline text-3xl [transform:translateZ(20px)] group-hover:[transform:translateZ(40px)]">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow [transform:translateZ(20px)] group-hover:[transform:translateZ(40px)]">
                <p className="text-lg text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
