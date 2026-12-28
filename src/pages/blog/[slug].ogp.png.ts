import type { APIRoute, GetStaticPaths } from "astro";
import { getBlogPostOgpImageResponse } from "../../components/OgpImage";
import { getBlogPosts, type BlogEntry } from "../../helpers/blog";

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getBlogPosts();
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
};

export const GET: APIRoute<{ post: BlogEntry }> = async ({ props }) => {
  return getBlogPostOgpImageResponse({
    title: props.post.data.title,
  });
};
