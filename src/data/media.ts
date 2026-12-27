// The first picture in a post is its main image. When that picture is a video,
// this returns the video's path (for example "/blog/teleop-demo.mp4").
const firstMedia =
  /<video\b[\s\S]*?\bsrc="([^"]+\.(?:mp4|webm|mov))"|!\[[^\]]*\]\(|<img\b|<Image\b/;

export const getMainVideo = (body: string | undefined) =>
  body ? firstMedia.exec(body)?.[1] : undefined;
