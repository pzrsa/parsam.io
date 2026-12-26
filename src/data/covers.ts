import type { CollectionEntry } from "astro:content";
import type { ImageMetadata } from "astro";

const images = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/blog/**/*.{webp,jpg,jpeg,png,gif}",
);

export const getPostCover = async (post: CollectionEntry<"blog">) => {
  if (!post.data.cover) return undefined;
  const load = images[`/src/assets/blog/${post.data.cover}`];
  return load ? (await load()).default : undefined;
};

// Only book notes have an author.
export const isBookPost = (post: CollectionEntry<"blog">) =>
  Boolean(post.data.author);
