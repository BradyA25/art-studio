import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getArtworkById, mockCreators } from "@/lib/data";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ArtworkPage({ params }: PageProps) {
  const { id } = await params;
  const artwork = getArtworkById(id);
  
  if (!artwork) {
    notFound();
  }
  
  const creator = mockCreators.find(c => c.id === artwork.creatorId);

  return (
    <div>
      {/* Artwork Detail */}
      <section className="py-12">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="relative aspect-[4/5] bg-[var(--surface)] rounded-lg overflow-hidden border border-[var(--border)]">
              <Image
                src={artwork.imageUrl}
                alt={artwork.title}
                fill
                className="object-contain"
                priority
              />
            </div>
            
            {/* Details */}
            <div>
              <Link
                href={`/creator/${creator?.username}`}
                className="text-sm text-[var(--accent)] hover:underline mb-2 inline-block"
              >
                ← Back to {creator?.name}
              </Link>
              
              <h1 className="text-3xl font-bold mb-2">{artwork.title}</h1>
              
              <Link
                href={`/creator/${creator?.username}`}
                className="flex items-center gap-2 mb-6"
              >
                {creator && (
                  <Image
                    src={creator.profileImageUrl}
                    alt={creator.name}
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                )}
                <span className="text-[var(--muted)]">{creator?.name}</span>
              </Link>
              
              <div className="space-y-4 mb-8">
                <p className="text-[var(--foreground)] leading-relaxed">
                  {artwork.description}
                </p>
              </div>
              
              {/* Artwork Info */}
              <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
                <div>
                  <span className="text-[var(--muted)]">Medium</span>
                  <p className="font-medium">{artwork.medium}</p>
                </div>
                <div>
                  <span className="text-[var(--muted)]">Dimensions</span>
                  <p className="font-medium">{artwork.dimensions}</p>
                </div>
                <div>
                  <span className="text-[var(--muted)]">Status</span>
                  <p className="font-medium">
                    {artwork.isSubscriberOnly ? (
                      <span className="badge badge-subscriber">Subscribers Only</span>
                    ) : artwork.isPublic ? (
                      <span className="badge badge-public">For Sale</span>
                    ) : (
                      <span className="badge badge-private">Private</span>
                    )}
                  </p>
                </div>
              </div>
              
              {/* Purchase Section */}
              {!artwork.isSubscriberOnly && (
                <div className="border-t border-[var(--border)] pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold">${artwork.price}</span>
                    <span className="text-sm text-[var(--muted)]">Digital Download</span>
                  </div>
                  
                  <button className="btn btn-accent w-full mb-3">
                    Purchase Now
                  </button>
                  <p className="text-xs text-center text-[var(--muted)]">
                    Secure payment via Stripe
                  </p>
                </div>
              )}
              
              {artwork.isSubscriberOnly && (
                <div className="border-t border-[var(--border)] pt-6">
                  <div className="bg-[var(--surface)] rounded-lg p-4 border border-[var(--border)] mb-4">
                    <p className="text-sm text-[var(--muted)] text-center">
                      This artwork is exclusive to subscribers of {creator?.name}
                    </p>
                  </div>
                  <Link
                    href={`/creator/${creator?.username}`}
                    className="btn btn-accent w-full text-center block"
                  >
                    Subscribe to Unlock
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      
      {/* Newsletter */}
      <section className="py-12 bg-[var(--surface)] border-t border-[var(--border)]">
        <div className="container">
          <div className="max-w-lg mx-auto text-center">
            <h3 className="font-semibold mb-2">Get notified about new artwork</h3>
            <p className="text-sm text-[var(--muted)] mb-4">
              Subscribe to {creator?.name} to be the first to know about new pieces.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="input flex-1"
              />
              <button type="submit" className="btn btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
