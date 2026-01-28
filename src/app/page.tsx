import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { mockListings } from '@/lib/data';
import { ListingCard } from '@/components/ListingCard';

export default function Home() {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <section className="relative flex h-[60vh] min-h-[400px] flex-col items-center justify-center bg-card p-4 text-center md:h-[70vh]">
        <div className="absolute inset-0 bg-primary/20" />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <h1 className="font-headline text-4xl font-bold md:text-6xl lg:text-7xl">
            Find Your Extra Space
          </h1>
          <p className="max-w-xl text-lg text-foreground/80">
            Rent secure, affordable storage from local hosts. Your space solution is just a click away.
          </p>
          <form className="mt-4 flex w-full max-w-lg flex-col items-center gap-2 sm:flex-row">
            <Input
              type="text"
              placeholder="Enter a location, e.g., 'Brooklyn, NY'"
              className="h-12 flex-grow bg-background/80 text-base backdrop-blur-sm"
            />
            <Button type="submit" size="lg" variant="accent" className="h-12 w-full sm:w-auto">
              <Search className="mr-2 h-5 w-5" />
              Search
            </Button>
          </form>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <h2 className="mb-8 text-center font-headline text-3xl font-bold md:text-4xl">
          Featured Spaces
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {mockListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
        <div className="mt-12 text-center">
            <Button variant="accent" size="lg">Explore More</Button>
        </div>
      </section>
    </div>
  );
}
