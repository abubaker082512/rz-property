export interface Property {
  id: string;
  title: string;
  price: string;
  location: string;
  type: 'Villa' | 'Apartment' | 'Penthouse' | 'Mansion';
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  description: string;
  features: string[];
  gallery: string[];
}

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'The Azure Penthouse',
    price: '$12,500,000',
    location: 'Downtown Waterfront',
    type: 'Penthouse',
    beds: 4,
    baths: 5,
    sqft: 4500,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000',
    description: 'Experience the pinnacle of luxury living in this breathtaking penthouse. Featuring floor-to-ceiling windows with panoramic ocean views, a private infinity pool, and world-class amenities.',
    features: ['Private Elevator', 'Wine Cellar', 'Smart Home System', 'Infinity Pool', '24/7 Concierge'],
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1600607687940-4e2a09cf159d?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1000'
    ]
  },
  {
    id: '2',
    title: 'Silver Oak Mansion',
    price: '$8,900,000',
    location: 'Beverly Hills Estate',
    type: 'Mansion',
    beds: 6,
    baths: 8,
    sqft: 8200,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000',
    description: 'A masterpiece of contemporary architecture, Silver Oak Mansion offers unparalleled privacy and sophistication. Nestled in the heart of the hills, this estate is perfect for grand entertaining.',
    features: ['Home Cinema', 'Tennis Court', 'Guest House', 'Library', 'Outdoor Kitchen'],
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1000'
    ]
  },
  {
    id: '3',
    title: 'Modernist Glass Villa',
    price: '$5,200,000',
    location: 'Palm Jumeirah',
    type: 'Villa',
    beds: 5,
    baths: 6,
    sqft: 5800,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=2000',
    description: 'Clean lines and open spaces define this stunning glass villa. Designed to blend indoor and outdoor living seamlessly, it offers a unique lifestyle in one of the world\'s most prestigious locations.',
    features: ['Beach Access', 'Gym', 'Sauna', 'Automated Lighting', 'Chef\'s Kitchen'],
    gallery: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?auto=format&fit=crop&q=80&w=1000'
    ]
  },
  {
    id: '4',
    title: 'Skyline View Apartment',
    price: '$2,100,000',
    location: 'Marina District',
    type: 'Apartment',
    beds: 3,
    baths: 3,
    sqft: 2200,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000',
    description: 'Modern urban living at its finest. This high-floor apartment features stunning city skyline views and high-end finishes throughout.',
    features: ['Balcony', 'Pool Access', 'Fitness Center', 'Parking', 'Security'],
    gallery: []
  },
  {
    id: '5',
    title: 'The Obsidian Retreat',
    price: '$15,000,000',
    location: 'Mountain Ridge',
    type: 'Mansion',
    beds: 7,
    baths: 9,
    sqft: 12000,
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=2000',
    description: 'An architectural marvel carved into the mountain side. The Obsidian Retreat offers absolute seclusion and luxury.',
    features: ['Helipad', 'Indoor Pool', 'Observatory', 'Spa', 'Smart Security'],
    gallery: []
  },
  {
    id: '6',
    title: 'Crystal Bay Villa',
    price: '$7,400,000',
    location: 'Coastal Cove',
    type: 'Villa',
    beds: 4,
    baths: 4,
    sqft: 4200,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=2000',
    description: 'A serene coastal villa with private beach access and stunning sunset views.',
    features: ['Ocean View', 'Garden', 'Patio', 'Fireplace', 'Modern Kitchen'],
    gallery: []
  }
];

export const TESTIMONIALS = [
  {
    name: 'James Wilson',
    role: 'Real Estate Investor',
    content: 'RZ Property provided an exceptional service. Their attention to detail and market knowledge is unmatched in the luxury sector.',
    image: 'https://i.pravatar.cc/150?u=james'
  },
  {
    name: 'Sarah Chen',
    role: 'Homeowner',
    content: 'Finding our dream home was a seamless experience with RZ. They understood exactly what we were looking for from day one.',
    image: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    name: 'Michael Ross',
    role: 'CEO, Tech Solutions',
    content: 'Professionalism and integrity are the core of RZ Property. I highly recommend them for any high-end property transactions.',
    image: 'https://i.pravatar.cc/150?u=michael'
  }
];
