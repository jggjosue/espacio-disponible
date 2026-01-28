import type { Listing } from '@/lib/data';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Badge } from './ui/badge';
import { Star, MapPin } from 'lucide-react';

type ListingCardProps = {
  listing: Listing;
};

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link href={`/listings/${listing.id}`} className="group">
      <Card className="overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
        <Carousel className="w-full">
          <CarouselContent>
            {listing.images.map((image, index) => (
              <CarouselItem key={index}>
                <div className="aspect-[4/3] relative">
                  <Image
                    src={image.url}
                    alt={listing.title}
                    fill
                    className="object-cover"
                    data-ai-hint={image.hint}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {listing.images.length > 1 && (
            <>
              <CarouselPrevious className="left-2" />
              <CarouselNext className="right-2" />
            </>
          )}
        </Carousel>
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <h3 className="font-headline text-lg font-bold truncate pr-2">{listing.title}</h3>
            {listing.rating > 0 && (
              <div className="flex items-center gap-1 flex-shrink-0">
                <Star className="h-4 w-4 text-accent fill-accent" />
                <span className="font-semibold">{listing.rating.toFixed(1)}</span>
              </div>
            )}
          </div>
          <div className="flex items-center text-muted-foreground text-sm mt-1">
             <MapPin className="w-4 h-4 mr-1"/>
             <span>{listing.location}</span>
          </div>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="font-bold text-lg">${listing.price}</span>
            <span className="text-muted-foreground text-sm">/ m² / month</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
