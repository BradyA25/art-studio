import Link from "next/link";
import Image from "next/image";
import { getFeaturedArtworks, mockCreators, searchArtworks } from "@/lib/data";

export default function Home() {
  const featuredArtworks = getFeaturedArtworks(6);

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Discover & Support Independent Artists
            </h1>
            <p className="text-lg text-[var(--muted)] mb-8">
              Explore original artwork from talented creators. Buy directly from artists or subscribe to support their work.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="#gallery" className="btn btn-primary">
                Browse Gallery
              </Link>
              <Link href="/dashboard" className="btn btn-outline">
                Become a Creator
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Artists */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-2xl font-semibold mb-8">Featured Artists</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockCreators.map((creator) => (
              <Link
                key={creator.id}
                href={`/creator/${creator.username}`}
                className="card p-6 flex items-center gap-4"
              >
                <Image
                  src={creator.profileImageUrl}
                  alt={creator.name}
                  width={64}
                  height={64}
                  className="rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold">{creator.name}</h3>
                  <p className="text-sm text-[var(--muted)]">View Profile</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-16 bg-[var(--surface)]">
        <div className="container">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-semibold">Featured Artwork</h2>
            <Link href="/gallery" className="text-sm text-[var(--accent)] hover:underline">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredArtworks.map((artwork) => {
              const creator = mockCreators.find(c => c.id === artwork.creatorId);
              return (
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
                      by {creator?.name}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">
                        ${artwork.price}
                      </span>
                      <span className="text-sm text-[var(--muted)]">
                        {artwork.medium}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-2xl font-semibold mb-4">Stay Updated</h2>
            <p className="text-[var(--muted)] mb-6">
              Subscribe to our newsletter to discover new artists and exclusive artwork.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="input flex-1"
              />
              <button type="submit" className="btn btn-accent whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
