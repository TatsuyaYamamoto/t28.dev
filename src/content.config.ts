import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

const blogSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  date: z.date(),
  modified: z.date().optional(),
  category: z.string().default("Tech"),
});

/**
 * 公開記事: docs/blog/<slug>/index.md
 */
const blog = defineCollection({
  loader: glob({ pattern: "*/index.md", base: "./docs/blog" }),
  schema: blogSchema,
});

/**
 * 下書き記事: docs/blog-draft/<slug>/index.md
 *
 * dev server (`astro dev`) でのみ読み込み、build では空の collection にする
 *
 * NOTE: docs/blog-draft に下書きが 1 件も無い状態で dev server を起動すると、glob() は watcher を登録しない。
 * 最初の下書きを追加したときは dev server を再起動すること。
 */
const blogDraft = defineCollection({
  loader: import.meta.env.DEV
    ? glob({ pattern: "*/index.md", base: "./docs/blog-draft" })
    : () => [],
  schema: blogSchema,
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
  ["blog-draft"]: blogDraft,
  ["s-works-achievement"]: sWorksAchievement,
};
