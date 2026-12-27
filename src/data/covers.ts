import type { CollectionEntry } from "astro:content";
import type { ImageMetadata } from "astro";
import { getMainVideo } from "./media";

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

// Small silent copies of main videos, made by `bun scripts/clips.ts`.
const clips = import.meta.glob<string>("/src/assets/blog/clips/*", {
  query: "?url",
  import: "default",
  eager: true,
});

// A post that opens with a video gets a moving card, if its clip has been made.
export const getPostClip = (post: CollectionEntry<"blog">) => {
  const video = getMainVideo(post.body);
  return video
    ? clips[`/src/assets/blog/clips/${video.split("/").pop()}`]
    : undefined;
};
