import { getCollection, type CollectionEntry } from "astro:content";

export type BlogEntry = CollectionEntry<"blog"> | CollectionEntry<"blog-draft">;

/**
 * 公開記事 (blog) と下書き記事 (blog-draft) をまとめて取得する
 *
 * blog-draft は dev server でのみ読み込まれ、build では空になる (src/content.config.ts)
 */
export const getBlogPosts = async (): Promise<BlogEntry[]> => {
  const [posts, drafts] = await Promise.all([
    getCollection("blog"),
    getCollection("blog-draft"),
  ]);
  return [...posts, ...drafts];
};
