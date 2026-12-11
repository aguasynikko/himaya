import Image from "next/image";
import manifest from "@/content/image-manifest.json";
import { imageSlots, type ImageSlotId } from "@/content/images";

const files = manifest as Record<string, string>;

type Props = {
  id: ImageSlotId;
  /** Frame classes, e.g. a responsive aspect ratio. Defaults to the slot's own ratio. */
  frameClassName?: string;
  /** Capiz sheen and a slight zoom on hover (of the photo, or of a `.zoom-parent` card). On by default. */
  zoomable?: boolean;
  sizes?: string;
  priority?: boolean;
};

/**
 * One photo slot. Renders the team's file from public/images/ when it exists,
 * otherwise a woven placeholder in the same frame, so adding a photo never
 * shifts the layout.
 */
export function SitePhoto({ id, frameClassName, zoomable = true, sizes = "100vw", priority }: Props) {
  const slot = imageSlots[id];
  const key = slot.path.replace(/\.[a-z0-9]+$/i, "");
  const src = files[key];
  const [w, h] = slot.aspect;

  return (
    <div
      className={`photo-frame ${zoomable ? "zoomable" : ""} ${frameClassName ?? ""}`}
      style={frameClassName ? undefined : { aspectRatio: `${w} / ${h}` }}
    >
      {src ? (
        <>
          <Image
            src={src}
            alt={slot.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover"
          />
          {slot.aiConcept ? (
            <span className="absolute bottom-3 left-3 z-[3] rounded-full bg-rattan/90 px-2.5 py-1 text-[12px] font-medium text-ink-soft">
              Concept visual
            </span>
          ) : null}
        </>
      ) : (
        <div
          role="img"
          aria-label={`Photo to come: ${slot.name}`}
          className="weave-cane absolute inset-0 flex items-center justify-center p-4 text-center"
        >
          <span className="max-w-[90%] rounded-[10px] bg-rattan px-3 py-1.5 text-[13px] leading-snug text-ink-soft shadow-[0_2px_8px_-4px_rgb(43_29_20/0.35)] sm:text-[14px]">
            Photo to come: {slot.name}
          </span>
        </div>
      )}
    </div>
  );
}
