import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { HeroAnimation } from "@/components/hero-animation";
import { ServiceRecommender } from "@/components/service-recommender";
import { ClientShowcase } from "@/components/client-showcase";
import { services } from "@/lib/placeholder-data";
import { Summarizer } from "@/components/summarizer";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <main className="flex-1">
        <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center">
          <div className="absolute inset-0 z-0">
            <HeroAnimation />
          </div>
          <div className="relative z-10 p-4 sm:p-6 md:p-8 space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-primary-foreground drop-shadow-lg">
              Engineering the Future of Industry
            </h1>
            <p className="max-w-[700px] mx-auto text-lg text-primary-foreground/90 md:text-xl drop-shadow-md">
              Leveraging AI and advanced engineering to provide innovative solutions for complex industrial challenges.
            </p>
            <div className="space-x-4 mt-6">
              <Button asChild size="lg" className="font-bold">
                <Link href="#services">Our Services</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="font-bold">
                 <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary/20 px-3 py-1 text-sm text-accent font-medium">Our Services</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">A Solution for Every Challenge</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From custom engineering to AI integration, we offer a comprehensive suite of services to elevate your industrial operations.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4 mt-12">
              {services.map((service) => (
                <Card key={service.title} className="h-full flex flex-col transition-all hover:shadow-xl hover:-translate-y-2">
                  <CardHeader className="items-center">
                    <div className="bg-accent/10 p-4 rounded-full">
                      <service.icon className="h-8 w-8 text-accent" />
                    </div>
                    <CardTitle className="text-center font-headline mt-4">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col justify-between pt-0">
                    <CardDescription className="text-center mb-4">{service.description.substring(0, 100)}...</CardDescription>
                    <Summarizer text={service.description} />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="recommender" className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <ServiceRecommender />
          </div>
        </section>

        <section id="clients" className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Trusted by Industry Leaders</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We partner with innovative companies to push the boundaries of what's possible.
              </p>
            </div>
            <div className="mt-12">
              <ClientShowcase />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
