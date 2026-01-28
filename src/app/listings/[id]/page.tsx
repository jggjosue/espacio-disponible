import { notFound } from 'next/navigation';
import { mockListings } from '@/lib/data';
import Image from 'next/image';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Icon from '@/components/Icon';
import { Star, MapPin } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

type ListingPageProps = {
  params: {
    id: string;
  };
};

export default function ListingPage({ params }: ListingPageProps) {
  const listing = mockListings.find((l) => l.id === params.id);

  if (!listing) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-5 lg:gap-12">
        <div className="md:col-span-3">
          <Carousel className="w-full rounded-lg overflow-hidden shadow-lg">
            <CarouselContent>
              {listing.images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-[4/3] relative">
                    <Image
                      src={image.url}
                      alt={`${listing.title} - view ${index + 1}`}
                      fill
                      className="object-cover"
                      data-ai-hint={image.hint}
                      sizes="(max-width: 768px) 100vw, 60vw"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {listing.images.length > 1 && (
                <>
                    <CarouselPrevious className="left-4" />
                    <CarouselNext className="right-4" />
                </>
            )}
          </Carousel>
        </div>

        <div className="md:col-span-2">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="font-headline text-3xl">{listing.title}</CardTitle>
              <div className="flex items-center gap-4 text-muted-foreground pt-2">
                <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4"/>
                    <span>{listing.location}</span>
                </div>
                {listing.rating > 0 && (
                    <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-accent fill-accent" />
                        <span>{listing.rating.toFixed(1)} ({listing.reviewCount} reviews)</span>
                    </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <div className="text-3xl font-bold">
                    ${listing.price}
                    <span className="text-base font-normal text-muted-foreground"> / m² / month</span>
                </div>
                <Button variant="accent" size="lg" className="w-full">
                    Rent Now
                </Button>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Size: <span className="font-bold text-foreground">{listing.size} m²</span></span>
                    <span>Total: <span className="font-bold text-foreground">${listing.price * listing.size}/month</span></span>
                </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-3">
            <Tabs defaultValue="description" className="w-full">
                <TabsList>
                    <TabsTrigger value="description">Description</TabsTrigger>
                    <TabsTrigger value="amenities">Amenities</TabsTrigger>
                    <TabsTrigger value="reviews">Reviews ({listing.reviewCount})</TabsTrigger>
                    <TabsTrigger value="host">Host</TabsTrigger>
                </TabsList>
                <TabsContent value="description" className="mt-4 text-foreground/80 leading-relaxed">
                  <p>{listing.description}</p>
                </TabsContent>
                <TabsContent value="amenities" className="mt-4">
                    <div className="grid grid-cols-2 gap-4">
                        {listing.amenities.map(amenity => (
                            <div key={amenity.name} className="flex items-center gap-3">
                                <Icon name={amenity.icon} className="w-6 h-6 text-primary" />
                                <span>{amenity.name}</span>
                            </div>
                        ))}
                    </div>
                </TabsContent>
                <TabsContent value="reviews" className="mt-4">
                    {listing.reviews.length > 0 ? (
                        <div className="space-y-6">
                            {listing.reviews.map(review => (
                                <div key={review.id} className="flex gap-4">
                                    <Avatar>
                                        <AvatarImage src={review.avatarUrl} data-ai-hint={review.avatarHint} />
                                        <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <span className="font-semibold">{review.author}</span>
                                            <span className="text-xs text-muted-foreground">{review.date}</span>
                                        </div>
                                        <div className="flex items-center gap-0.5 mt-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-accent fill-accent' : 'text-muted-foreground/50'}`} />
                                            ))}
                                        </div>
                                        <p className="mt-2 text-foreground/80">{review.comment}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted-foreground">No reviews yet.</p>
                    )}
                </TabsContent>
                <TabsContent value="host" className="mt-4">
                    <div className="flex items-center gap-4">
                        <Avatar className="w-16 h-16">
                            <AvatarImage src={listing.host.avatarUrl} data-ai-hint={listing.host.avatarHint} />
                            <AvatarFallback>{listing.host.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h3 className="text-xl font-bold">{listing.host.name}</h3>
                            <p className="text-muted-foreground">Host</p>
                            <Button variant="outline" className="mt-2">Contact Host</Button>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
      </div>
    </div>
  );
}
