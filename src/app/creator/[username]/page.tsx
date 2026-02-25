import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getCreatorByUsername, getArtworksByCreator } from "@/lib/data";

interface PageProps {
  params: Promise<{ username: string }>;
}

export default async function CreatorPage({ params }: PageProps) {
  const { username } = await params;
  const creator = getCreatorByUsername(username);
  
  if (!creator) {
    notFound();
  }
  
  const artworks = getArtworksByCreator(creator.id);

  return (
    <div>
      {/* Creator Header */}
      <section className="py-16 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <Image
              src={creator.profileImageUrl}
              alt={creator.name}
              width={160}
              height={160}
              className="rounded-full object-cover ring-4 ring-[var(--border)]"
            />
            <div className="text-center md:text-left">
              <h1 className="text-3xl font-bold mb-2">{creator.name}</h1>
              <p className="text-[var(--muted)] mb-4 max-w-xl">{creator.bio}</p>
              <div className="flex gap-3 justify-center md:justify-start">
                <button className="btn btn-accent">
                  Subscribe - $9.99/mo
                </button>
                <button className="btn btn-outline">
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Benefits */}
      <section className="py-8 border-b border-[var(--border)]">
        <div className="container">
          <div className="bg-[var(--surface)] rounded-lg p-6 border border-[var(--border)]">
            <h3 className="font-semibold mb-4">Subscriber Benefits</h3>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[var(--muted)]">
              <li className="flex items-center gap-2">
                <span className="text-[var(--success)]">✓</span>
                Early access to new artwork
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[var(--success)]">✓</span>
                Exclusive subscriber collections
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[var(--success)]">✓</span>
                20% discount on all purchases
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-2xl font-semibold mb-8">Gallery ({artworks.length} pieces)</h2>
          {artworks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {artworks.map((artwork) => (
                <Link
                  key={artwork.id}
                  href={`/artwork/${artwork.id}`}
                  className="card group"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={artwork.imageUrl}
                      alt={artwork.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {artwork.isSubscriberOnly && (
                      <span className="absolute top-3 right-3 badge badge-subscriber">
                        Subscribers Only
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-1">{artwork.title}</h3>
                    <p className="text-sm text-[var(--muted)] mb-2">
                      {artwork.medium}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">
                        ${artwork.price}
                      </span>
                      <span className="text-sm text-[var(--muted)]">
                        {artwork.dimensions}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-[var(--muted)] py-12">
              No artwork published yet.
            </p>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-[var(--surface)] border-t border-[var(--border)]">
        <div className="container">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-xl font-semibold mb-4">Get Notified of New Artwork</h2>
            <p className="text-[var(--muted)] mb-6">
              Subscribe to {creator.name}'s updates and be the first to know about new pieces.
            </p>
            <form className="flex gap-2 max-w-md mx-auto">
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
