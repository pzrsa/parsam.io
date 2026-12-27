// Draws the picture that shows when a page is shared (X, iMessage, Slack...).
// Every page uses this one drawing, so they all look the same.
import satori from "satori";
import sharp from "sharp";

// The colours of every share image. Change them here.
// They match the site in light mode: off-white with soft warm black text.
const palette = {
  background: "#fdfcfc",
  text: "#2e2d25",
  muted: "rgba(46, 45, 37, 0.7)",
  rule: "rgba(46, 45, 37, 0.22)",
};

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

type Picture = { src: string; width: number; height: number };

// Book covers are tall, so the whole cover shows. Other pictures are cropped
// square, keeping the part named by `position` (the middle by default).
export const loadPicture = async (
  file: string,
  shape: "book" | "square",
  position?: string,
): Promise<Picture> => {
  const { data, info } = await sharp(file)
    .rotate()
    .resize(
      shape === "book" ? { height: 960 } : { width: 720, height: 720, position },
    )
    .png()
    .toBuffer({ resolveWithObject: true });
  return {
    src: `data:image/png;base64,${data.toString("base64")}`,
    width: Math.round(info.width / 2),
    height: Math.round(info.height / 2),
  };
};

const box = (style: object, children: unknown) => ({
  type: "div",
  props: { style: { display: "flex", ...style }, children },
});

export const drawShareImage = async ({
  title,
  author,
  summary,
  picture,
}: {
  title: string;
  author?: string;
  summary?: string;
  picture?: Picture;
}) => {
  const longTitle = title.length > 40;

  const words = box({ flexDirection: "column" }, [
    box(
      {
        fontSize: picture ? "46px" : "54px",
        fontWeight: 700,
        lineHeight: 1.2,
      },
      title,
    ),
    // Book notes name the book's author under the title.
    ...(author ? [box({ fontSize: "28px", marginTop: "10px" }, author)] : []),
    ...(summary
      ? [
          box(
            {
              display: "block",
              lineClamp: longTitle ? 3 : 5,
              fontSize: picture ? "26px" : "30px",
              lineHeight: 1.45,
              marginTop: "26px",
              color: palette.muted,
            },
            summary,
          ),
        ]
      : []),
  ]);

  const footer = box(
    { borderTop: `2px solid ${palette.rule}`, paddingTop: "20px" },
    [
      box({ fontSize: "22px", fontWeight: 700, flex: 1 }, "Parsa Mesgarha"),
      box({ fontSize: "18px", color: palette.muted }, "parsamesg.com"),
    ],
  );

  const left = box(
    {
      flexDirection: "column",
      justifyContent: "space-between",
      height: "100%",
      flex: 1,
      minWidth: 0,
    },
    [words, footer],
  );

  const card = box(
    {
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
      height: "100%",
      padding: "60px",
      gap: picture ? "48px" : "0",
      backgroundColor: palette.background,
      color: palette.text,
      fontFamily: "Literata",
    },
    picture
      ? [
          left,
          {
            type: "img",
            props: {
              src: picture.src,
              style: {
                width: `${picture.width}px`,
                height: `${picture.height}px`,
                objectFit: "cover",
                border: `2px solid ${palette.rule}`,
                flexShrink: 0,
              },
            },
          },
        ]
      : [left],
  );

  fonts ??= [loadFont(400), loadFont(700)];
  const svg = await satori(card as any, {
    width: 1200,
    height: 600,
    fonts: await Promise.all(fonts),
  });
  return new Uint8Array(await sharp(Buffer.from(svg)).png().toBuffer());
};

export const pngResponse = (png: Uint8Array) =>
  new Response(png, { headers: { "Content-Type": "image/png" } });
