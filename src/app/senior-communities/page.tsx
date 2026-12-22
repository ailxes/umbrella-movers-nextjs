import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { publishedCommunities, visibleCommunities, type CommunityType } from "@/data/seniorCommunities";
import { generateBreadcrumbSchema, siteUrl, socialImage } from "@/lib/seo";

const title = "Senior Living Communities We Serve in Las Vegas";
const description =
  "Moving guides for senior living communities in Las Vegas and Henderson, based on moves we have done there. Woman-owned, licensed (CPCN 3364) and insured.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/senior-communities" },
  robots: publishedCommunities.length === 0 ? { index: false } : undefined,
  openGraph: { type: "website", url: `${siteUrl}/senior-communities`, title, description, images: [{ url: socialImage }] },
};

const typeOrder: CommunityType[] = ["Independent living", "Assisted living", "Memory care", "55+ community"];

export default function SeniorCommunitiesPage() {
  // The hub goes live with the first published community.
  if (visibleCommunities.length === 0) notFound();

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteUrl },
    { name: "Senior Moving", url: `${siteUrl}/services/senior-moving` },
    { name: "Senior Living Communities", url: `${siteUrl}/senior-communities` },
  ]);

  // A community with several care levels is listed once, under its first type.
  const groups = typeOrder
    .map((type) => ({
      type,
      communities: visibleCommunities
        .filter((c) => c.types[0] === type)
        .sort((a, b) => a.address.city.localeCompare(b.address.city) || a.name.localeCompare(b.name)),
    }))
    .filter((group) => group.communities.length > 0);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />
      <main>
        <section className="bg-foreground text-background pt-32 pb-12">
          <div className="container mx-auto px-4">
            <Breadcrumb className="mb-6">
              <BreadcrumbList>
                <BreadcrumbItem><BreadcrumbLink asChild><Link href="/" className="text-white/70 hover:text-white">Home</Link></BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator className="text-white/40" />
                <BreadcrumbItem><BreadcrumbLink asChild><Link href="/services/senior-moving" className="text-white/70 hover:text-white">Senior Moving</Link></BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator className="text-white/40" />
                <BreadcrumbItem><BreadcrumbPage className="text-white">Senior Living Communities</BreadcrumbPage></BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Senior Living Communities We Serve in Las Vegas &amp; Henderson</h1>
            <p className="text-white/80 text-lg max-w-2xl mb-6">Moving guides for communities where our crews have worked, so you can plan before move day.</p>
            <a href="tel:702-533-2853" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold hover:bg-primary/90 transition-colors">
              <Phone className="h-4 w-4" /> Call 702-533-2853
            </a>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              {groups.map((group) => (
                <div key={group.type}>
                  <h2 className="text-2xl font-bold mb-4">{group.type}</h2>
                  <ul className="space-y-4">
                    {group.communities.map((community) => (
                      <li key={community.slug}>
                        <Link href={`/senior-communities/${community.slug}`} className="group block p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors">
                          <span className="block font-semibold text-foreground group-hover:text-primary mb-1">
                            {community.name}{community.status === "draft" ? " (draft)" : ""}
                          </span>
                          <span className="block text-sm text-muted-foreground mb-2">{community.address.city}, {community.address.state}</span>
                          <span className="block text-muted-foreground">{community.summary}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="p-6 bg-accent/10 rounded-lg border border-accent/20">
                <h2 className="text-xl font-bold mb-2">Moving to a community not listed here?</h2>
                <p className="text-muted-foreground mb-3">This is not every community we work in. Tell us where you are moving and we will confirm its access rules before move day.</p>
                <Link href="/services/senior-moving" className="inline-flex items-center gap-2 text-primary hover:underline font-medium">
                  <ArrowRight className="h-4 w-4" /> See how our senior moves work
                </Link>
              </div>
              <p className="text-sm text-muted-foreground">These are independent guides by Umbrella Movers. We are not affiliated with or endorsed by the communities listed.</p>
            </div>
            <div className="lg:col-span-1">
              <div id="quote-form" className="sticky top-24 scroll-mt-24">
                <QuoteForm submitLabel="Get My Senior Moving Estimate" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
