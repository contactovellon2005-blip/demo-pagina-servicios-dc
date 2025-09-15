"use client";

import React from "react";
import Autoplay from "embla-carousel-autoplay"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { clients } from "@/lib/placeholder-data";
import { Building } from "lucide-react";

export function ClientShowcase() {
    const plugin = React.useRef(
        Autoplay({ delay: 2000, stopOnInteraction: true })
    )

  return (
    <Carousel
      plugins={[plugin.current]}
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full max-w-6xl mx-auto"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
    >
      <CarouselContent>
        {clients.map((client, index) => (
          <CarouselItem key={index} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/5">
            <div className="p-1">
              <Card className="bg-transparent border-none shadow-none">
                <CardContent className="flex flex-col aspect-square items-center justify-center p-6 gap-2 opacity-70 hover:opacity-100 transition-opacity">
                   <Building className="w-10 h-10 text-muted-foreground" />
                   <span className="text-lg font-semibold font-headline text-center text-muted-foreground">{client.name}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
