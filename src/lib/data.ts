import { PlaceHolderImages } from '@/lib/placeholder-images';

export type Amenity = {
  name: string;
  icon: any;
};

export type Host = {
  name: string;
  avatarUrl: string;
  avatarHint: string;
};

export type Review = {
  id: string;
  author: string;
  avatarUrl: string;
  avatarHint: string;
  rating: number;
  comment: string;
  date: string;
};

export type Listing = {
  id: string;
  title: string;
  location: string;
  size: number;
  price: number;
  rating: number;
  reviewCount: number;
  images: { url: string; hint: string }[];
  amenities: Amenity[];
  description: string;
  host: Host;
  reviews: Review[];
};

const getImage = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    if (!img) return { url: 'https://placehold.co/800x600', hint: 'placeholder' };
    return { url: img.imageUrl, hint: img.imageHint };
}

export const mockListings: Listing[] = [
  {
    id: '1',
    title: 'Cozy Basement Storage',
    location: 'Brooklyn, NY',
    size: 10,
    price: 15,
    rating: 4.8,
    reviewCount: 23,
    images: [
      getImage('storage-1-1'),
      getImage('storage-1-2'),
      getImage('storage-1-3'),
    ],
    amenities: [
      { name: 'Security Camera', icon: 'Video' },
      { name: '24/7 Access', icon: 'Clock' },
      { name: 'Climate Control', icon: 'ThermometerSun' },
    ],
    description:
      'A spacious and dry basement perfect for storing seasonal items, furniture, or boxes. Easy access through a side door. The space is monitored by security cameras for your peace of mind.',
    host: {
      name: 'Jane Doe',
      avatarUrl: getImage('avatar-1').url,
      avatarHint: getImage('avatar-1').hint,
    },
    reviews: [
      {
        id: 'r1',
        author: 'John Smith',
        avatarUrl: getImage('avatar-2').url,
        avatarHint: getImage('avatar-2').hint,
        rating: 5,
        comment: 'Great space and Jane was very helpful. Highly recommend!',
        date: '2 months ago',
      },
      {
        id: 'r2',
        author: 'Emily White',
        avatarUrl: getImage('avatar-3').url,
        avatarHint: getImage('avatar-3').hint,
        rating: 4,
        comment: 'Good value for the price. The access is convenient.',
        date: '3 months ago',
      },
    ],
  },
  {
    id: '2',
    title: 'Secure Garage Corner',
    location: 'Queens, NY',
    size: 8,
    price: 18,
    rating: 4.9,
    reviewCount: 31,
    images: [
        getImage('storage-2-1'), 
        getImage('storage-2-2')
    ],
    amenities: [
      { name: 'Security Camera', icon: 'Video' },
      { name: 'Private', icon: 'Lock' },
      { name: 'Drive-up Access', icon: 'Car' },
    ],
    description:
      'A secure corner of a two-car garage. Perfect for boxes, sports equipment, or a motorcycle. The garage is detached and has its own lock.',
    host: {
      name: 'Michael Brown',
      avatarUrl: getImage('avatar-4').url,
      avatarHint: getImage('avatar-4').hint,
    },
    reviews: [
      {
        id: 'r3',
        author: 'Jane Doe',
        avatarUrl: getImage('avatar-1').url,
        avatarHint: getImage('avatar-1').hint,
        rating: 5,
        comment: 'Perfect for my needs. Michael was very accommodating.',
        date: '1 month ago',
      },
    ],
  },
  {
    id: '3',
    title: 'Sunny Spare Room',
    location: 'Manhattan, NY',
    size: 12,
    price: 25,
    rating: 4.7,
    reviewCount: 15,
    images: [
        getImage('storage-3-1'), 
        getImage('storage-3-2')
    ],
    amenities: [
      { name: 'Climate Control', icon: 'ThermometerSun' },
      { name: 'Elevator Access', icon: 'Building' },
    ],
    description:
      'A bright and clean spare room in a doorman building. Ideal for temperature-sensitive items like art or electronics. Not for frequent access.',
    host: {
      name: 'Emily White',
      avatarUrl: getImage('avatar-3').url,
      avatarHint: getImage('avatar-3').hint,
    },
    reviews: [],
  },
  {
    id: '4',
    title: 'Dry Attic Space',
    location: 'Bronx, NY',
    size: 15,
    price: 12,
    rating: 4.5,
    reviewCount: 19,
    images: [
        getImage('storage-4-1')
    ],
    amenities: [{ name: 'Dry', icon: 'Droplets' }],
    description:
      'Large attic space for long-term storage. Access is limited so please plan accordingly. Great for items you don\'t need to access often.',
    host: {
      name: 'John Smith',
      avatarUrl: getImage('avatar-2').url,
      avatarHint: getImage('avatar-2').hint,
    },
    reviews: [
        {
        id: 'r4',
        author: 'Michael Brown',
        avatarUrl: getImage('avatar-4').url,
        avatarHint: getImage('avatar-4').hint,
        rating: 4,
        comment: 'Lots of space for a good price.',
        date: '5 months ago',
      },
    ],
  },
];

export const dashboardData = {
  myListings: mockListings.slice(0, 2),
  bookingRequests: [
    {
      id: 'br1',
      listingTitle: 'Cozy Basement Storage',
      renterName: 'John Smith',
      dates: 'Oct 1, 2024 - Dec 31, 2024',
    },
    {
      id: 'br2',
      listingTitle: 'Secure Garage Corner',
      renterName: 'Emily White',
      dates: 'Nov 1, 2024 - Nov 30, 2024',
    },
  ],
  earnings: {
    total: 1250.75,
    monthlyData: [
      { month: 'May', earnings: 250 },
      { month: 'Jun', earnings: 300 },
      { month: 'Jul', earnings: 280 },
      { month: 'Aug', earnings: 420.75 },
    ],
  },
};
