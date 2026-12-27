import type { CollectionEntry } from "astro:content";
import type { APIRoute } from "astro";
import { resolve } from "node:path";
import { isBookPost } from "../../data/covers";
import { getBlogPosts, getPostExcerpt } from "../../data/utils";
import {
  drawShareImage,
  loadPicture,
  pngResponse,
} from "../../lib/share_image";

// Drawn once at build time. Drawing on request ran over Cloudflare's processing
// limit, so most requests failed.
export async function getStaticPaths() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: CollectionEntry<"blog"> };
  const picture = post.data.cover
    ? await loadPicture(
        resolve("src/assets/blog", post.data.cover),
        isBookPost(post) ? "book" : "square",
        post.data.coverPosition,
      )
    : undefined;

  // The first lines of the post, or its description when it has one.
  const { title } = post.data;
  const length = picture ? (title.length > 40 ? 140 : 230) : 330;
  const summary = post.data.description || getPostExcerpt(post, length);

  return pngResponse(
    await drawShareImage({
      title,
      author: post.data.author,
      summary,
      picture,
    }),
  );
};
