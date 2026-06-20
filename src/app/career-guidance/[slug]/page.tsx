"use client";

import { use, useMemo } from "react";
import Link from "next/link";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ARTICLES } from "@/lib/data";
import { Bookmark } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ArticleDetailsClient } from "@/components/site/ArticleDetailsClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function BlogPostDetail({ params }: PageProps) {
  const { t } = useTranslation();
  const resolvedParams = use(params);
  const { slug } = resolvedParams;

  // Search local storage or hardcoded ARTICLES
  const staticArticle = useMemo(() => {
    return ARTICLES.find((a) => a.slug === slug);
  }, [slug]);

  // Query all database articles to find the current one and construct the related list
  const { data: dbArticles = [], isLoading } = useQuery({
    queryKey: ["public-db-articles"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
  });

  const dbArticle = useMemo(() => {
    return dbArticles.find((a) => a.slug === slug);
  }, [dbArticles, slug]);

  const article = useMemo(() => {
    if (staticArticle) return staticArticle;
    if (!dbArticle) return null;
    const wordsCount = dbArticle.content.split(/\s+/).length;
    return {
      title: dbArticle.title,
      slug: dbArticle.slug,
      excerpt: dbArticle.meta_description || dbArticle.content.substring(0, 160) + "...",
      date: new Date(dbArticle.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      author: dbArticle.author_name,
      readTime: `${Math.max(1, Math.ceil(wordsCount / 200))} min read`,
      categories: [dbArticle.category],
      tags: [dbArticle.category],
      content: dbArticle.content.split("\n\n"),
      featured_image: dbArticle.featured_image,
    };
  }, [staticArticle, dbArticle]);

  // Merge Supabase articles with static ones for related list mapping
  const mergedArticles = useMemo(() => {
    const dbMapped = dbArticles.map((dbA) => {
      const wordsCount = dbA.content.split(/\s+/).length;
      return {
        title: dbA.title,
        slug: dbA.slug,
        excerpt: dbA.meta_description || dbA.content.substring(0, 160) + "...",
        date: new Date(dbA.created_at).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        author: dbA.author_name,
        readTime: `${Math.max(1, Math.ceil(wordsCount / 200))} min read`,
        categories: [dbA.category],
        tags: [dbA.category],
        content: dbA.content.split("\n\n"),
        featured_image: dbA.featured_image,
      };
    });

    const staticFiltered = ARTICLES.filter(
      (sA) => !dbMapped.some((dbA) => dbA.slug.toLowerCase() === sA.slug.toLowerCase())
    );

    return [...dbMapped, ...staticFiltered];
  }, [dbArticles]);

  // Related posts: show up to 4 articles from the same categories/tags (excluding this one)
  const relatedArticles = useMemo(() => {
    if (!article) return [];
    return mergedArticles.filter(
      (a) =>
        a.slug !== article.slug &&
        (a.categories.some((c) => article.categories.includes(c)) ||
          a.tags.some((t) => article.tags.includes(t))),
    ).slice(0, 4);
  }, [article, mergedArticles]);

  if (isLoading && !staticArticle) {
    return (
      <SiteLayout>
        <div className="flex h-[50vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      </SiteLayout>
    );
  }

  if (!article) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-xl text-center py-24 px-4">
          <Bookmark className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground">{t("career.articleNotFound")}</h2>
          <p className="text-sm text-muted-foreground mt-2">{t("career.articleNotFoundDesc")}</p>
          <Link href="/career-guidance">
            <button className="mt-6 px-6 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-bold shadow hover:shadow-md transition-all">
              {t("career.backButton")}
            </button>
          </Link>
        </div>
      </SiteLayout>
    );
  }

  return (
    <ArticleDetailsClient article={article} relatedArticles={relatedArticles} />
  );
}
