import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PostCard } from "@/components/blog/post-card";
import { PostLayout } from "@/components/blog/post-layout";
import { getAllPosts, getPostBySlug, getPostSlugs } from "@/lib/blog/get-posts";
import { renderMDX } from "@/lib/blog/mdx";
import {
  StructuredData,
  blogPostingSchema,
  breadcrumbSchema,
} from "@/components/seo/structured-data";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
  };
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const content = await renderMDX(post.content);

  const allPosts = getAllPosts();
  const relatedPosts = allPosts
    .filter((p) => p.slug !== slug)
    .slice(0, 2);

  return (
    <section className="py-16 sm:py-24">
      <StructuredData
        data={blogPostingSchema({
          title: post.frontmatter.title,
          description: post.frontmatter.description,
          date: post.frontmatter.date,
          author: post.frontmatter.author,
          slug,
        })}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: post.frontmatter.title, href: `/blog/${slug}` },
        ])}
      />
      <Container>
        <div className="mx-auto max-w-3xl mb-10">
          <div className="flex items-center gap-3 mb-4">
            <Badge>{post.frontmatter.category}</Badge>
            <time
              dateTime={post.frontmatter.date}
              className="text-sm text-gray-500"
            >
              {formatDate(post.frontmatter.date)}
            </time>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-4">
            {post.frontmatter.title}
          </h1>
          <p className="text-gray-500">By {post.frontmatter.author}</p>
        </div>

        <PostLayout>{content}</PostLayout>

        <div className="mx-auto max-w-3xl mt-16 rounded-xl bg-navy-50 p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Need help with your fleet?
          </h2>
          <p className="text-gray-600 mb-6">
            FleetService Pro provides expert heavy-duty truck repair and fleet
            maintenance services throughout the greater St. Louis area.
          </p>
          <Button href="/contact">Get a Free Quote</Button>
        </div>

        {relatedPosts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              More from our blog
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 max-w-4xl mx-auto">
              {relatedPosts.map((related) => (
                <PostCard key={related.slug} post={related} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
