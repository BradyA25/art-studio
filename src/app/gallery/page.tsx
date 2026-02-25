"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { mockArtworks, mockCreators } from "@/lib/data";

export default function GalleryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMedium, setSelectedMedium] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);

  const mediums = Array.from(new Set(mockArtworks.map(a => a.medium).filter(Boolean)));

  const filteredArtworks = mockArtworks.filter(artwork => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!artwork.title.toLowerCase().includes(query) && 
          !artwork.description.toLowerCase().includes(query)) {
        return false;
      }
    }
    if (selectedMedium && artwork.medium !== selectedMedium) {
      return false;
    }
    if (artwork.price < priceRange[0] || artwork.price > priceRange[1]) {
      return false;
    }
    return true;
  });

  return (
    <div>
      {/* Header */}
      <section className="py-12 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="container">
          <h1 className="text-3xl font-bold mb-6">Art Gallery</h1>
          
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Search artwork..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input md:w-64"
            />
            <select
              value={selectedMedium}
              onChange={(e) => setSelectedMedium(e.target.value)}
              className="input md:w-48"
            >
              <option value="">All Mediums</option>
              {mediums.map(medium => (
                <option key={medium} value={medium}>{medium}</option>
              ))}
            </select>
            <div className="flex items-center gap-2">
              <span className="text-sm text-[var(--muted)]">Price:</span>
              <input
                type="number"
                placeholder="Min"
                value={priceRange[0] || ""}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                className="input w-24"
              />
              <span className="text-[var(--muted)]">-</span>
              <input
                type="number"
                placeholder="Max"
                value={priceRange[1] || ""}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="input w-24"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="container">
          <p className="text-sm text-[var(--muted)] mb-6">
            Showing {filteredArtworks.length} artwork{filteredArtworks.length !== 1 ? "s" : ""}
          </p>
          
          {filteredArtworks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArtworks.map((artwork) => {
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
          ) : (
            <div className="text-center py-12">
              <p className="text-[var(--muted)]">No artwork found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
