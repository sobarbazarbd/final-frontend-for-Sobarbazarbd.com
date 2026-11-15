import Image from "next/image";

const optimizedHosts = new Set(["api.hetdcl.com", "backend.droploo.com", "sobarbazarbd.com"]);

export default function OptimizedImage({ src, alt = "", width = 320, height = 320, sizes = "(max-width: 575px) 50vw, (max-width: 1199px) 33vw, 240px", ...props }) {
  const source = typeof src === "string" && src ? src : "/assets/images/thumbs/product-two-img1.png";
  let canOptimize = source.startsWith("/") && !source.startsWith("//");
  try {
    const url = new URL(source);
    canOptimize = url.protocol === "https:" && optimizedHosts.has(url.hostname);
  } catch {}
  return <Image {...props} src={source} alt={alt} width={width} height={height} sizes={sizes} unoptimized={!canOptimize} />;
}
