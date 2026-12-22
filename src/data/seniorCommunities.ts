// Moving guides for individual senior living communities.
//
// RULES
// - Only add communities Umbrella Movers has actually worked in.
// - Every fact comes from a real move or a cited source. If it is not known,
//   leave it out. The page hides empty sections.
// - Never add client names, unit numbers, health details, or photos of belongings.
//   This file can end up in public JavaScript, including draft entries.
// - Fill entries in from docs/senior-move-notes.md, then set status to "published".
//   The build fails if a published entry is too thin (see assertPublishable).

export type CommunityType = "Independent living" | "Assisted living" | "Memory care" | "55+ community";

export interface CommunityUnit {
  type: string;
  squareFeet: number[];
  whatFits?: string; // From moves we have done, not estimated from square footage
}

export interface CommunityLogistics {
  truckParking?: string;
  loadingEntrance?: string;
  elevator?: string;
  moveHours?: string;
  insuranceCertificate?: string;
  walkingDistance?: string;
}

export interface SeniorCommunity {
  slug: string;
  name: string;
  types: CommunityType[];
  operator?: string;
  address: { street: string; city: string; state: string; zip: string };
  locationSlugs: string[]; // Matching /locations pages that link to this guide
  summary: string; // One line, shown on the hub page
  metaTitle: string;
  metaDescription: string;
  units: CommunityUnit[];
  logistics: CommunityLogistics;
  moveStories: { title: string; body: string }[]; // Anonymous
  faqs: { question: string; answer: string }[]; // Specific to this community
  sources: { label: string; url: string }[];
  lastVerified: string; // YYYY-MM-DD
  status: "draft" | "published";
}

export const logisticsLabels: Record<keyof CommunityLogistics, string> = {
  truckParking: "Truck parking",
  loadingEntrance: "Loading entrance",
  elevator: "Elevator",
  moveHours: "Move hours",
  insuranceCertificate: "Certificate of insurance",
  walkingDistance: "Walk from truck to door",
};

export const seniorCommunities: SeniorCommunity[] = [
  {
    slug: "cactus-valley-retirement",
    name: "Cactus Valley Retirement",
    types: ["Independent living"],
    operator: "Resort Lifestyle Communities",
    address: { street: "11088 Amigo St.", city: "Henderson", state: "NV", zip: "89052" },
    locationSlugs: ["henderson"],
    summary: "Independent living for ages 55 and over, with studio to three-bedroom apartments.",
    metaTitle: "Moving to Cactus Valley Retirement, Henderson",
    metaDescription:
      "Planning a move to Cactus Valley Retirement in Henderson, NV? See apartment sizes, truck parking and elevator notes from a licensed, woman-owned local mover.",
    units: [
      { type: "Studio", squareFeet: [566] },
      {
        type: "One bedroom",
        squareFeet: [588, 650, 706, 759],
        whatFits: "A bed, couch, recliner, chair, coffee table, and TV, plus personal belongings, in a one-bedroom we moved.",
      },
      { type: "Two bedroom", squareFeet: [1013, 1114, 1138] },
      { type: "Three bedroom", squareFeet: [1206] },
    ],
    // From one move out of the community. Confirmed by the managing partner, December 2026.
    logistics: {
      truckParking: "On our move, the truck parked a few buildings away. Ask the community where your movers can park before move day.",
      elevator: "Our crew used the service elevator, arranged with the community ahead of time.",
      walkingDistance: "Plan for a long carry. From where we parked, it was a fairly long walk to the building.",
    },
    moveStories: [
      {
        title: "Moving out of a one-bedroom apartment",
        body: "We moved a resident out of a one-bedroom apartment here, with a bed frame, couch, recliner, chair, coffee table, television, and many personal belongings they wanted wrapped and kept safe. Our crew coordinated with the community beforehand, parked a few buildings away, and used the service elevator. The long walk to the truck is worth knowing about early, because it adds time to the move.",
      },
    ],
    faqs: [],
    sources: [
      {
        label: "Cactus Valley Retirement, Resort Lifestyle Communities",
        url: "https://rlcommunities.com/communities/nevada/cactus-valley-retirement/",
      },
    ],
    lastVerified: "2026-12-16",
    status: "published",
  },
];

function assertPublishable(community: SeniorCommunity) {
  const missing: string[] = [];
  if (community.units.length === 0) missing.push("apartment sizes");
  if (Object.values(community.logistics).filter((v) => v?.trim()).length < 3) missing.push("at least 3 logistics facts");
  if (community.moveStories.length + community.faqs.length === 0) missing.push("a move story or community-specific FAQ");
  if (missing.length > 0) {
    throw new Error(`Senior community "${community.slug}" is published but is missing: ${missing.join(", ")}.`);
  }
}

export const publishedCommunities = seniorCommunities.filter((c) => c.status === "published");
publishedCommunities.forEach(assertPublishable);

// Drafts can be reviewed in local development and on Vercel preview deployments.
// On the live site they return a 404. Server-side use only.
export const showDrafts = process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";
export const visibleCommunities = showDrafts ? seniorCommunities : publishedCommunities;
