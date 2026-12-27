import type { CollectionEntry } from "astro:content";
import type { APIRoute } from "astro";
import { resolve } from "node:path";
import satori from "satori";
import sharp from "sharp";
import { isBookPost } from "../../data/covers";
import { getBlogPosts } from "../../data/utils";

// Drawn once at build time. Drawing on request ran over Cloudflare's processing
// limit, so most requests failed.
export async function getStaticPaths() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}

const loadFont = async (weight: 400 | 700) => {
  const res = await fetch(
    `https://cdn.jsdelivr.net/npm/@fontsource/literata/files/literata-latin-${weight}-normal.woff`,
  );
  if (!res.ok) throw new Error(`Could not load Literata ${weight}`);
  return {
    name: "Literata",
    data: await res.arrayBuffer(),
    weight,
    style: "normal" as const,
  };
};

let fonts: ReturnType<typeof loadFont>[] | undefined;

// Book covers are tall, so show the whole cover. Other covers are cropped square.
const loadCover = async (post: CollectionEntry<"blog">) => {
  if (!post.data.cover) return undefined;
  const file = resolve("src/assets/blog", post.data.cover);
  const { data, info } = await sharp(file)
    .rotate()
    .resize(isBookPost(post) ? { height: 960 } : { width: 720, height: 720 })
    .png()
    .toBuffer({ resolveWithObject: true });
  return {
    src: `data:image/png;base64,${data.toString("base64")}`,
    width: Math.round(info.width / 2),
    height: Math.round(info.height / 2),
  };
};

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: CollectionEntry<"blog"> };
  const cover = await loadCover(post);

  const leftPanel = {
    type: "div",
    props: {
      style: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        flex: 1,
        minWidth: 0,
      },
      children: [
        {
          type: "div",
          props: {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            },
            children: [
              {
                type: "h1",
                props: {
                  style: {
                    fontSize: cover ? "42px" : "52px",
                    fontWeight: "700",
                    margin: "0",
                    lineHeight: "1.3",
                  },
                  children: post.data.title,
                },
              },
            ],
          },
        },
        {
          type: "div",
          props: {
            style: {
              borderTop: "3px solid black",
              paddingTop: "20px",
              display: "flex",
            },
            children: [
              {
                type: "span",
                props: {
                  style: {
                    fontSize: "22px",
                    fontWeight: "700",
                    flex: 1,
                  },
                  children: "Parsa Mesgarha",
                },
              },
              {
                type: "span",
                props: {
                  style: {
                    fontSize: "18px",
                    fontWeight: "400",
                  },
                  children: "parsamesg.com",
                },
              },
            ],
          },
        },
      ],
    },
  };

  const html = {
    type: "div",
    props: {
      style: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "60px",
        backgroundColor: "#ffedd5",
        color: "black",
        fontFamily: "Literata",
        gap: cover ? "48px" : "0",
      },
      children: cover
        ? [
            leftPanel,
            {
              type: "img",
              props: {
                src: cover.src,
                style: {
                  width: `${cover.width}px`,
                  height: `${cover.height}px`,
                  objectFit: "cover",
                  border: "2px solid black",
                  boxShadow: "4px 4px 0 0 rgba(0,0,0,1)",
                  flexShrink: 0,
                },
              },
            },
          ]
        : [leftPanel],
    },
  };

  fonts ??= [loadFont(400), loadFont(700)];
  const svg = await satori(html as any, {
    width: 1200,
    height: 600,
    fonts: await Promise.all(fonts),
  });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
