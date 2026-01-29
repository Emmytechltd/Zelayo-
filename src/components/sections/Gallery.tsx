"use client";
import React, { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from "next/image";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const galleryImages = [
  "/images/cctv.jpg",
  "/images/cctv2.jpg",
  "/images/smarthome.jpg",
  "/images/zea33.jpg",
  "/images/zea334.jpg",
  "/images/zela3.jpg",
  "/images/zelayo.jpg",
];

export function Gallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' }, [
    Autoplay({ delay: 4000, stopOnInteraction: false })
  ]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Recent Projects</h2>
            <p className="text-muted-foreground">A glimpse into our installation and maintenance work.</p>
        </div>
        
        <div className="relative max-w-5xl mx-auto group">
            <div className="overflow-hidden rounded-xl" ref={emblaRef}>
                <div className="flex -ml-4">
                    {galleryImages.map((src, index) => (
                        <div key={index} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] min-w-0 pl-4">
                            <div className="relative aspect-video md:aspect-[4/3] overflow-hidden rounded-lg bg-slate-200">
                                <Image 
                                    src={src} 
                                    alt={`Project ${index + 1}`}
                                    fill
                                    className="object-cover transition-transform duration-500 hover:scale-105"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation Buttons */}
            <Button 
                variant="secondary" 
                size="icon" 
                className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 hover:bg-white text-black shadow-lg z-10"
                onClick={scrollPrev}
            >
                <ChevronLeft className="w-6 h-6" />
            </Button>
            
            <Button 
                variant="secondary" 
                size="icon" 
                className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 hover:bg-white text-black shadow-lg z-10"
                onClick={scrollNext}
            >
                <ChevronRight className="w-6 h-6" />
            </Button>
        </div>
      </div>
    </section>
  );
}
