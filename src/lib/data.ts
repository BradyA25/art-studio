import { Creator, Artwork } from '@/types';

export const mockCreators: Creator[] = [
  {
    id: '1',
    name: 'Elena Rodriguez',
    email: 'elena@artstudio.com',
    username: 'elena-rodriguez',
    bio: 'Contemporary abstract artist exploring the intersection of emotion and color. Based in Barcelona, creating visual poetry one canvas at a time.',
    profileImageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    stripeAccountId: 'acct_123',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-06-20T14:30:00Z',
  },
  {
    id: '2',
    name: 'Marcus Chen',
    email: 'marcus@artstudio.com',
    username: 'marcus-chen',
    bio: 'Digital artist and illustrator specializing in surreal landscapes and dreamlike imagery. Let your imagination wander.',
    profileImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    stripeAccountId: 'acct_456',
    createdAt: '2024-02-10T09:00:00Z',
    updatedAt: '2024-07-15T11:20:00Z',
  },
  {
    id: '3',
    name: 'Sofia Andersson',
    email: 'sofia@artstudio.com',
    username: 'sofia-andersson',
    bio: 'Scandinavian minimalism meets organic forms. Creating spaces of calm and contemplation through fine art.',
    profileImageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    stripeAccountId: 'acct_789',
    createdAt: '2024-03-05T08:00:00Z',
    updatedAt: '2024-08-10T16:45:00Z',
  },
];

export const mockArtworks: Artwork[] = [
  {
    id: '1',
    creatorId: '1',
    title: 'Ocean of Emotions',
    description: 'A deep exploration of the human emotional landscape through cascading blues and turbulent greens. This piece invites viewers to dive into their own inner oceans.',
    imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=1000&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=500&fit=crop',
    price: 450,
    isPublic: true,
    isSubscriberOnly: false,
    status: 'Published',
    medium: 'Acrylic on Canvas',
    dimensions: '36" x 48"',
    createdAt: '2024-05-10T12:00:00Z',
    updatedAt: '2024-05-10T12:00:00Z',
  },
  {
    id: '2',
    creatorId: '1',
    title: 'Sunset Dreams',
    description: 'Warm hues blending into twilight - capturing that magical moment when day meets night.',
    imageUrl: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=800&h=600&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=400&h=300&fit=crop',
    price: 320,
    isPublic: true,
    isSubscriberOnly: false,
    status: 'Published',
    medium: 'Oil on Canvas',
    dimensions: '24" x 36"',
    createdAt: '2024-06-15T14:30:00Z',
    updatedAt: '2024-06-15T14:30:00Z',
  },
  {
    id: '3',
    creatorId: '2',
    title: 'Digital Sunrise',
    description: 'A futuristic landscape where technology meets nature. Generated through algorithms, refined by hand.',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop',
    price: 280,
    isPublic: true,
    isSubscriberOnly: false,
    status: 'Published',
    medium: 'Digital Art / Print',
    dimensions: '20" x 20"',
    createdAt: '2024-07-01T10:00:00Z',
    updatedAt: '2024-07-01T10:00:00Z',
  },
  {
    id: '4',
    creatorId: '2',
    title: 'Neon Garden',
    description: 'An ethereal garden blooming with digital flowers under an endless neon sky.',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&h=1000&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=500&fit=crop',
    price: 350,
    isPublic: true,
    isSubscriberOnly: false,
    status: 'Published',
    medium: 'Digital Art / Print',
    dimensions: '24" x 30"',
    createdAt: '2024-07-20T16:00:00Z',
    updatedAt: '2024-07-20T16:00:00Z',
  },
  {
    id: '5',
    creatorId: '3',
    title: 'Silent Space',
    description: 'Minimalist composition exploring the beauty of empty space and subtle gradients.',
    imageUrl: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800&h=600&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=400&h=300&fit=crop',
    price: 520,
    isPublic: true,
    isSubscriberOnly: false,
    status: 'Published',
    medium: 'Acrylic on Canvas',
    dimensions: '40" x 40"',
    createdAt: '2024-08-05T09:00:00Z',
    updatedAt: '2024-08-05T09:00:00Z',
  },
  {
    id: '6',
    creatorId: '3',
    title: 'Nordic Light',
    description: 'Inspired by the magical light of Scandinavian summers. Soft, calming, transcendent.',
    imageUrl: 'https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?w=800&h=800&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?w=400&h=400&fit=crop',
    price: 480,
    isPublic: true,
    isSubscriberOnly: false,
    status: 'Published',
    medium: 'Mixed Media',
    dimensions: '30" x 30"',
    createdAt: '2024-08-25T11:30:00Z',
    updatedAt: '2024-08-25T11:30:00Z',
  },
];

export function getCreatorByUsername(username: string): Creator | undefined {
  return mockCreators.find(c => c.username === username);
}

export function getArtworkById(id: string): Artwork | undefined {
  return mockArtworks.find(a => a.id === id);
}

export function getArtworksByCreator(creatorId: string): Artwork[] {
  return mockArtworks.filter(a => a.creatorId === creatorId);
}

export function getFeaturedArtworks(limit: number = 6): Artwork[] {
  return mockArtworks.slice(0, limit);
}

export function searchArtworks(query: string): Artwork[] {
  const lowerQuery = query.toLowerCase();
  return mockArtworks.filter(
    a => a.title.toLowerCase().includes(lowerQuery) ||
         a.description.toLowerCase().includes(lowerQuery) ||
         a.medium?.toLowerCase().includes(lowerQuery)
  );
}

export function filterArtworks(category?: string, minPrice?: number, maxPrice?: number): Artwork[] {
  return mockArtworks.filter(a => {
    if (category && a.medium?.toLowerCase() !== category.toLowerCase()) return false;
    if (minPrice && a.price < minPrice) return false;
    if (maxPrice && a.price > maxPrice) return false;
    return true;
  });
}
