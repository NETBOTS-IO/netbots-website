import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BlogListClient } from "@/components/blog/BlogListClient";
import { CtaBand, PageHero } from "@/components/site/ui";
import { BreadcrumbListSchema } from "@/components/structured-data/BreadcrumbListSchema";
import { getPosts } from "@/lib/sanity/client";

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <BreadcrumbListSchema
        items={[
          { name: "Home", item: "https://netbots.io" },
          { name: "Insights", item: "https://netbots.io/blog" },
        ]}
      />
      <Header />

      <main>
        <PageHero
          eyebrow="Knowledge & Engineering Insights"
          title="Architectural Insights &"
          accent="AI Engineering"
        >
          Battlefield-tested playbooks on building sub-second web platforms, autonomous AI agents,
          and scaling modern technology agencies.
        </PageHero>

        <BlogListClient initialPosts={posts} />

        <CtaBand
          title="Ready to Build Something Extraordinary?"
          text="Whether you need to architect an enterprise platform, integrate autonomous AI agents, or join our 21-Day Founder Lab masterclass, let's connect."
        />
      </main>

      <Footer />
    </div>
  );
}
