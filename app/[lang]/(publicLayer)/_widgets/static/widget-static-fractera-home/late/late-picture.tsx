// @local — a background of `public/home/back/` with its blurred copy from the build (lib/images/previews.generated.ts); the rest is the island's, late-picture.client.tsx.
import { IMAGE_PREVIEWS } from "@/lib/images/previews.generated"
import { LateImage } from "./late-picture.client"

export function LatePicture({ name, fill, first, className }: { name: string; fill?: boolean; first?: boolean; className?: string }) {
  const src = `/home/back/${name}.avif`
  return <LateImage src={src} blur={IMAGE_PREVIEWS[src]?.blurDataURL} fill={fill} first={first} className={className} />
}
