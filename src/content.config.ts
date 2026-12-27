import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";
import { slug as githubSlug } from "github-slugger";

/**
 * blog collection の対象ファイル
 *
 * - docs/blog/<slug>/index.md: 公開記事
 * - docs/blog-draft/<slug>/index.md: 下書き記事。dev server (`astro dev`) でのみ描画し、build 対象には含めない
 */
const blogPatterns = import.meta.env.DEV
  ? ["blog/*/index.md", "blog-draft/*/index.md"]
  : ["blog/*/index.md"];

const blog = defineCollection({
  loader: glob({
    pattern: blogPatterns,
    base: "./docs",
    // `blog/` or `blog-draft/` の prefix を除いた directory 名を id にする
    // (glob loader の default と同様に frontmatter の slug を優先し、github-slugger で slug 化する)
    generateId: ({ entry, data }) => {
      if (typeof data.slug === "string") {
        return data.slug;
      }
      // entry: "blog/<dirName>/index.md" or "blog-draft/<dirName>/index.md"
      const dirName = entry.split("/")[1] ?? entry;
      return githubSlug(dirName);
    },
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.date(),
    modified: z.date().optional(),
    category: z.string().default("Tech"),
  }),
});

const sWorksAchievement = defineCollection({
  loader: glob({ pattern: "*/index.mdx", base: "./docs/s-works-achievement" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.date(),
      description: z.string(),
      project: z.union([
        z.literal("ラブライブ！シリーズ"),
        z.literal("ラブライブ！虹ヶ咲学園スクールアイドル同好会"),
        z.literal("イキヅライブ！"),
        z.literal("こどものままでもママになりたい！"),
      ]),
      heroImage: image(),
      links: z
        .object({
          label: z.string(),
          href: z.string(),
          type: z.union([z.literal("twitter"), z.literal("external")]),
        })
        .array(),
    }),
});

export const collections = {
  blog,
  ["s-works-achievement"]: sWorksAchievement,
};
