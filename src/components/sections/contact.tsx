import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MessageSquare, Users } from "lucide-react";

const contactOptions = [
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: "Sales & Partnerships",
    description: "Interested in enterprise solutions or collaboration? Contact our sales team.",
    buttonText: "Contact Sales",
  },
  {
    icon: <MessageSquare className="h-10 w-10 text-primary" />,
    title: "General Inquiries",
    description: "For any other questions or information, please reach out to us.",
    buttonText: "Send a Message",
  },
  {
    icon: <Mail className="h-10 w-10 text-primary" />,
    title: "Support",
    description: "Need help with the platform? Our support team is ready to assist you.",
    buttonText: "Get Support",
  }
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
            Get in Touch
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-xl text-muted-foreground">
            Whether you're a developer, a fund manager, or just curious, we're here to help you get started with Almanak.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {contactOptions.map(option => (
            <Card key={option.title} className="group flex flex-col items-center text-center transition-all duration-300 hover:shadow-2xl [transform-style:preserve-3d] hover:[transform:rotateY(-10deg)_rotateX(10deg)]">
              <CardHeader>
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20 [transform:translateZ(50px)]">
                  {option.icon}
                </div>
                <CardTitle className="mt-6 font-headline text-3xl">{option.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-lg">{option.description}</CardDescription>
              </CardContent>
              <CardFooter className="w-full">
                <Button variant="outline" size="lg" className="w-full">{option.buttonText}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
