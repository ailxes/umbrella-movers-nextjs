import { MetadataRoute } from "next";
import { locationPagesData } from "@/data/locationPages";
import { servicesData } from "@/data/services";
import { blogPosts } from "@/data/blogPosts";
import { destinationsData } from "@/data/destinations";
import { recentMoves } from "@/data/recentMoves";
import { publishedCommunities } from "@/data/seniorCommunities";

const BASE_URL = "https://www.umbrellamovers.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 1.0 },
    { url: `${BASE_URL}/services`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/locations`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/destinations`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${BASE_URL}/why-choose-us`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE_URL}/moving-checklist`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE_URL}/recent-moves`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${BASE_URL}/rate`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${BASE_URL}/privacy`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.1 },
    { url: `${BASE_URL}/terms`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.1 },
  ];

  const locationPages = Object.values(locationPagesData).map((loc) => ({
    url: `${BASE_URL}/locations/${loc.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const servicePages = Object.keys(servicesData).map((slug) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogPages = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const destinationPages = Object.keys(destinationsData).map((slug) => ({
    url: `${BASE_URL}/destinations/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const recentMovePages = recentMoves.map((move) => ({
    url: `${BASE_URL}/recent-moves/${move.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Drafts stay out of the sitemap, and the hub joins once a community is published.
  const seniorCommunityPages = publishedCommunities.length === 0 ? [] : [
    { url: `${BASE_URL}/senior-communities`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    ...publishedCommunities.map((community) => ({
      url: `${BASE_URL}/senior-communities/${community.slug}`,
      lastModified: new Date(community.lastVerified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [...staticPages, ...locationPages, ...servicePages, ...blogPages, ...destinationPages, ...recentMovePages, ...seniorCommunityPages];
}
