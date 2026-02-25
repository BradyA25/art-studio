"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { mockArtworks, mockCreators } from "@/lib/data";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("artwork");
  
  // Using first creator as demo
  const creator = mockCreators[0];
  const artworks = mockArtworks.filter(a => a.creatorId === creator.id);

  const stats = {
    totalArtwork: artworks.length,
    totalSales: 12,
    totalRevenue: 4280,
    subscribers: 45,
  };

  return (
    <div>
      {/* Dashboard Header */}
      <section className="py-8 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Image
                src={creator.profileImageUrl}
                alt={creator.name}
                width={64}
                height={64}
                className="rounded-full"
              />
              <div>
                <h1 className="text-xl font-bold">{creator.name}</h1>
                <Link
                  href={`/creator/${creator.username}`}
                  className="text-sm text-[var(--accent)] hover:underline"
                >
                  View Public Profile →
                </Link>
              </div>
            </div>
            <button className="btn btn-accent">
              + Upload Artwork
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[var(--surface)] rounded-lg p-4 border border-[var(--border)]">
              <p className="text-sm text-[var(--muted)]">Total Artwork</p>
              <p className="text-2xl font-bold">{stats.totalArtwork}</p>
            </div>
            <div className="bg-[var(--surface)] rounded-lg p-4 border border-[var(--border)]">
              <p className="text-sm text-[var(--muted)]">Total Sales</p>
              <p className="text-2xl font-bold">{stats.totalSales}</p>
            </div>
            <div className="bg-[var(--surface)] rounded-lg p-4 border border-[var(--border)]">
              <p className="text-sm text-[var(--muted)]">Revenue</p>
              <p className="text-2xl font-bold">${stats.totalRevenue}</p>
            </div>
            <div className="bg-[var(--surface)] rounded-lg p-4 border border-[var(--border)]">
              <p className="text-sm text-[var(--muted)]">Subscribers</p>
              <p className="text-2xl font-bold">{stats.subscribers}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-4 border-b border-[var(--border)]">
        <div className="container">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab("artwork")}
              className={`text-sm font-medium pb-2 border-b-2 transition-colors ${
                activeTab === "artwork"
                  ? "border-[var(--accent)] text-[var(--foreground)]"
                  : "border-transparent text-[var(--muted)]"
              }`}
            >
              My Artwork
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`text-sm font-medium pb-2 border-b-2 transition-colors ${
                activeTab === "analytics"
                  ? "border-[var(--accent)] text-[var(--foreground)]"
                  : "border-transparent text-[var(--muted)]"
              }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`text-sm font-medium pb-2 border-b-2 transition-colors ${
                activeTab === "settings"
                  ? "border-[var(--accent)] text-[var(--foreground)]"
                  : "border-transparent text-[var(--muted)]"
              }`}
            >
              Settings
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-8">
        <div className="container">
          {activeTab === "artwork" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold">My Artwork</h2>
                <button className="btn btn-outline text-sm">
                  + Add New
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--border)]">
                      <th className="text-left py-3 px-4 text-sm font-medium text-[var(--muted)]">Artwork</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-[var(--muted)]">Status</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-[var(--muted)]">Price</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-[var(--muted)]">Sales</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-[var(--muted)]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {artworks.map((artwork) => (
                      <tr key={artwork.id} className="border-b border-[var(--border)]">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <Image
                              src={artwork.thumbnailUrl}
                              alt={artwork.title}
                              width={48}
                              height={48}
                              className="rounded object-cover"
                            />
                            <div>
                              <p className="font-medium">{artwork.title}</p>
                              <p className="text-xs text-[var(--muted)]">{artwork.medium}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`badge ${
                            artwork.status === "Published" ? "badge-public" : "badge-private"
                          }`}>
                            {artwork.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">${artwork.price}</td>
                        <td className="py-3 px-4">{Math.floor(Math.random() * 10)}</td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button className="text-sm text-[var(--accent)] hover:underline">
                              Edit
                            </button>
                            <Link
                              href={`/artwork/${artwork.id}`}
                              className="text-sm text-[var(--accent)] hover:underline"
                            >
                              View
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="text-center py-12">
              <h2 className="text-lg font-semibold mb-4">Analytics Coming Soon</h2>
              <p className="text-[var(--muted)]">
                View detailed analytics about your artwork performance, sales, and subscriber growth.
              </p>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="max-w-2xl">
              <h2 className="text-lg font-semibold mb-6">Profile Settings</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Display Name</label>
                  <input
                    type="text"
                    defaultValue={creator.name}
                    className="input"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Bio</label>
                  <textarea
                    defaultValue={creator.bio}
                    rows={4}
                    className="input"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Profile Image URL</label>
                  <input
                    type="url"
                    defaultValue={creator.profileImageUrl}
                    className="input"
                  />
                </div>
                
                <div className="pt-4 border-t border-[var(--border)]">
                  <h3 className="font-medium mb-4">Subscription Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Monthly Subscription Price</label>
                      <input
                        type="number"
                        defaultValue={9.99}
                        step="0.01"
                        className="input"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <button className="btn btn-primary">Save Changes</button>
                  <button className="btn btn-outline">Cancel</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
