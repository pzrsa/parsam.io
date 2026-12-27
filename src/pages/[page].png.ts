import type { APIRoute } from "astro";
import { resolve } from "node:path";
import { siteDescription } from "../data/utils";
import { drawShareImage, loadPicture, pngResponse } from "../lib/share_image";

// Share images for the pages that are not posts, such as /home.png and
// /blog.png. Drawn once at build time, like the post ones.
const pages = { home: "Home", blog: "Blog", subscribe: "Subscribe" };

export const getStaticPaths = () =>
  Object.entries(pages).map(([page, title]) => ({
    params: { page },
    props: { title },
  }));

export const GET: APIRoute = async ({ props }) =>
  pngResponse(
    await drawShareImage({
      title: props.title as string,
      summary: siteDescription,
      picture: await loadPicture(resolve("src/assets/avatar.webp"), "square"),
    }),
  );
