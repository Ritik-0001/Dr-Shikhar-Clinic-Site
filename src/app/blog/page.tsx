import type { Metadata } from "next";
import { BlogCard } from "@/components/blog/blog-card";
import { BlogFilter } from "@/components/blog/blog-filter";
import { CtaBanner } from "@/components/ui/cta-banner";
import { PageHero } from "@/components/ui/page-hero";
import { blogGroup } from "@/data/blog";
import { getAllPosts } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Dental Health Blog & Patient Guides | Shree Hari Dental Care",
  absoluteTitle: true,
  description:
    "Clinical articles and patient guides by Dr. Shikhar Selara on dental implants, root canal care, tooth sensitivity, and oral hygiene.",
  path: "/blog",
  keywords: ["dental blog India", "dental implants guide", "root canal care", "oral hygiene tips", "tooth sensitivity"],
});

export default async function BlogPage() {
  const posts = await getAllPosts();
  const counts: Record<string, number> = { all: posts.length };
  for (const p of posts) {
    const g = blogGroup(p);
    if (g) counts[g] = (counts[g] ?? 0) + 1;
  }
  return (
    <>
      <PageHero
        eyebrow="Blog & patient resources"
        title="Dental Health Guides & Patient Resources"
        description="Straightforward guides on what treatments involve, how to look after your teeth and when to see a dentist."
        breadcrumbs={[{ label: "Blog" }]}
      />

      <section className="section-y pt-4 sm:pt-6" aria-labelledby="articles-heading">
        <h2 id="articles-heading" className="sr-only">
          Articles
        </h2>
        <div className="container-page">
          <BlogFilter counts={counts}>
            <ul className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p, i) => (
                <li key={p.slug} data-group={blogGroup(p) ?? "other"}>
                  <BlogCard post={p} index={i} />
                </li>
              ))}
            </ul>
          </BlogFilter>
        </div>
      </section>

      <CtaBanner className="pt-8" />
    </>
  );
}
