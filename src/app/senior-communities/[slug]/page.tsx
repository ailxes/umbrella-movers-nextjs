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
import { logisticsLabels, visibleCommunities, type CommunityLogistics } from "@/data/seniorCommunities";
import { locationPagesData } from "@/data/locationPages";
import { generateBreadcrumbSchema, siteUrl, socialImage } from "@/lib/seo";

export function generateStaticParams() {
  return visibleCommunities.map((community) => ({ slug: community.slug }));
}

const getCommunity = (slug: string) => visibleCommunities.find((c) => c.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const community = getCommunity(slug);
  if (!community) return {};
  return {
    title: community.metaTitle,
    description: community.metaDescription,
    alternates: { canonical: `/senior-communities/${slug}` },
    robots: community.status === "draft" ? { index: false } : undefined,
    openGraph: {
      url: `${siteUrl}/senior-communities/${slug}`,
      title: community.metaTitle,
      description: community.metaDescription,
      images: [{ url: socialImage }],
    },
  };
}

export default async function SeniorCommunityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const community = getCommunity(slug);
  if (!community) notFound();

  const { address } = community;
  const pageUrl = `${siteUrl}/senior-communities/${slug}`;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteUrl },
    { name: "Senior Moving", url: `${siteUrl}/services/senior-moving` },
    { name: "Senior Living Communities", url: `${siteUrl}/senior-communities` },
    { name: community.name, url: pageUrl },
  ]);

  // Describes our moving service only. The community is never marked up as ours.
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": pageUrl,
    name: `Senior moving in ${address.city}, ${address.state}`,
    description: community.metaDescription,
    provider: { "@type": "MovingCompany", "@id": `${siteUrl}/#organization`, name: "Umbrella Movers" },
    areaServed: { "@type": "City", name: `${address.city}, ${address.state}` },
  };

  const logistics = (Object.keys(logisticsLabels) as (keyof CommunityLogistics)[]).filter((key) => community.logistics[key]?.trim());
  const showWhatFits = community.units.some((unit) => unit.whatFits);
  const locations = community.locationSlugs.map((s) => locationPagesData[s]).filter(Boolean);
  const verified = new Date(`${community.lastVerified}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Header />
      <main>
        <section className="bg-foreground text-background pt-32 pb-12">
          <div className="container mx-auto px-4">
            <Breadcrumb className="mb-6">
              <BreadcrumbList>
                <BreadcrumbItem><BreadcrumbLink asChild><Link href="/" className="text-white/70 hover:text-white">Home</Link></BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator className="text-white/40" />
                <BreadcrumbItem><BreadcrumbLink asChild><Link href="/senior-communities" className="text-white/70 hover:text-white">Senior Living Communities</Link></BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator className="text-white/40" />
                <BreadcrumbItem><BreadcrumbPage className="text-white">{community.name}</BreadcrumbPage></BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            {community.status === "draft" && (
              <p className="inline-block bg-accent text-accent-foreground text-sm font-semibold px-3 py-1 rounded mb-4">Draft: not visible on the live site</p>
            )}
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Moving to {community.name}</h1>
            <p className="text-white/80 text-lg max-w-2xl mb-2">{community.summary}</p>
            <p className="text-white/70 mb-6">{address.street}, {address.city}, {address.state} {address.zip}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="tel:702-533-2853" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold hover:bg-primary/90 transition-colors">
                <Phone className="h-4 w-4" /> Call 702-533-2853
              </a>
              <a href="#quote-form" className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-foreground transition-colors">
                Get My Estimate <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              {community.units.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-3">{showWhatFits ? "Apartment sizes and what fits" : "Apartment sizes"}</h2>
                  <p className="text-muted-foreground mb-4">Compare these with the rooms you are leaving before you decide what to bring. Confirm the exact floor plan with the community.</p>
                  <div className="overflow-x-auto rounded-lg border border-border">
                    <table className="w-full text-left">
                      <thead className="bg-muted/50">
                        <tr>
                          <th scope="col" className="p-4 font-semibold">Apartment</th>
                          <th scope="col" className="p-4 font-semibold">Square feet</th>
                          {showWhatFits && <th scope="col" className="p-4 font-semibold">What has fit</th>}
                        </tr>
                      </thead>
                      <tbody>
                        {community.units.map((unit) => (
                          <tr key={unit.type} className="border-t border-border">
                            <th scope="row" className="p-4 font-medium">{unit.type}</th>
                            <td className="p-4 text-muted-foreground">{unit.squareFeet.map((n) => n.toLocaleString("en-US")).join(" / ")}</td>
                            {showWhatFits && <td className="p-4 text-muted-foreground">{unit.whatFits ?? "Ask us"}</td>}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {logistics.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-3">Move-day access</h2>
                  <dl className="space-y-4">
                    {logistics.map((key) => (
                      <div key={key} className="p-5 bg-card rounded-lg border border-border">
                        <dt className="font-semibold mb-1">{logisticsLabels[key]}</dt>
                        <dd className="text-muted-foreground">{community.logistics[key]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {community.moveStories.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-3">Moves we have done here</h2>
                  <div className="space-y-6">
                    {community.moveStories.map((story) => (
                      <div key={story.title}>
                        <h3 className="text-lg font-semibold mb-1">{story.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{story.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h2 className="text-2xl font-bold mb-3">Choose only the help you need</h2>
                <p className="text-muted-foreground leading-relaxed mb-3">Packing, unpacking, furniture setup and our other senior moving services are optional. We customize each move, so you are not paying for services you do not need.</p>
                <Link href="/services/senior-moving" className="inline-flex items-center gap-2 text-primary hover:underline font-medium">
                  <ArrowRight className="h-4 w-4" /> See available senior moving services
                </Link>
              </div>

              {community.faqs.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-4">Questions about moving here</h2>
                  <div className="space-y-6">
                    {community.faqs.map((faq) => (
                      <div key={faq.question}>
                        <h3 className="text-lg font-semibold mb-1">{faq.question}</h3>
                        <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {locations.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold mb-3">Nearby service areas</h2>
                  <ul className="space-y-2">
                    {locations.map((loc) => (
                      <li key={loc.slug}>
                        <Link href={`/locations/${loc.slug}`} className="inline-flex items-center gap-2 text-primary hover:underline">
                          <ArrowRight className="h-4 w-4" /> {loc.locationName} movers
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border-t border-border pt-6 text-sm text-muted-foreground space-y-2">
                <p>Independent moving guide by Umbrella Movers. Not affiliated with or endorsed by {community.name}.</p>
                <p>
                  Last checked {verified}. Source:{" "}
                  {community.sources.map((source, i) => (
                    <span key={source.url}>
                      {i > 0 && ", "}
                      <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">{source.label}</a>
                    </span>
                  ))}
                  . Rules and floor plans can change, so confirm them with the community.
                </p>
              </div>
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
