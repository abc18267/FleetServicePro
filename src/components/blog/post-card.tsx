import Link from "next/link";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BlogPost } from "@/types/blog";

interface PostCardProps {
  post: BlogPost;
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function PostCard({ post }: PostCardProps) {
  const { slug, frontmatter } = post;

  return (
    <Link href={`/blog/${slug}`} className="block">
      <Card as="article" className="h-full">
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge>{frontmatter.category}</Badge>
            <time
              dateTime={frontmatter.date}
              className="text-sm text-gray-500"
            >
              {formatDate(frontmatter.date)}
            </time>
          </div>
          <h2 className="text-xl font-bold text-gray-900 leading-tight">
            {frontmatter.title}
          </h2>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 mb-4">{frontmatter.description}</p>
          <span className="text-amber-600 font-semibold text-sm">
            Read more &rarr;
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
