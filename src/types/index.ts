export interface Creator {
  id: string;
  name: string;
  email: string;
  username: string;
  bio: string;
  profileImageUrl: string;
  stripeAccountId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Artwork {
  id: string;
  creatorId: string;
  creator?: Creator;
  title: string;
  description: string;
  imageUrl: string;
  thumbnailUrl: string;
  price: number;
  isPublic: boolean;
  isSubscriberOnly: boolean;
  status: 'Draft' | 'Published' | 'Bought' | 'Archived';
  dimensions?: string;
  medium?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Subscriber {
  id: string;
  creatorId: string;
  email: string;
  stripeSubscriptionId: string;
  status: 'ACTIVE' | 'CANCELED';
  createdAt: string;
  updatedAt: string;
}

export interface Purchase {
  id: string;
  artworkId: string;
  artwork?: Artwork;
  buyerEmail: string;
  stripePaymentIntentId: string;
  amount: number;
  createdAt: string;
}

export type ArtworkStatus = 'Draft' | 'Published' | 'Bought' | 'Archived';
export type SubscriberStatus = 'ACTIVE' | 'CANCELED';
