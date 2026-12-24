import Image from "next/image";

type StickerPlacement = {
  src: string;
  side: "left" | "right";
  top: string;
  left: string;
  size: number;
  rotate: number;
};

const placements: StickerPlacement[] = [
  // Left gutter
  { src: "/stickers/rust.png", side: "left", top: "14%", left: "46%", size: 88, rotate: -10 },
  { src: "/stickers/typescript.png", side: "left", top: "33%", left: "58%", size: 66, rotate: 8 },
  { src: "/stickers/neural.png", side: "left", top: "51%", left: "42%", size: 80, rotate: -6 },
  { src: "/stickers/java.png", side: "left", top: "69%", left: "58%", size: 72, rotate: 10 },
  { src: "/stickers/go.png", side: "left", top: "86%", left: "44%", size: 112, rotate: -8 },
  // Right gutter
  { src: "/stickers/linux.png", side: "right", top: "13%", left: "54%", size: 84, rotate: 8 },
  { src: "/stickers/python.png", side: "right", top: "31%", left: "42%", size: 80, rotate: -10 },
  { src: "/stickers/c.png", side: "right", top: "49%", left: "58%", size: 78, rotate: 7 },
  { src: "/stickers/git.png", side: "right", top: "67%", left: "42%", size: 76, rotate: -8 },
  { src: "/stickers/docker.png", side: "right", top: "85%", left: "58%", size: 78, rotate: 9 },
];

export default function BackgroundStickers() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden select-none overflow-hidden xl:block"
    >
      {(["left", "right"] as const).map((side) => (
        <div
          key={side}
          className={`absolute inset-y-0 overflow-hidden ${
            side === "left"
              ? "left-0 w-[calc((100vw-56rem)/2)]"
              : "right-0 w-[calc((100vw-56rem)/2)]"
          }`}
        >
          {placements
            .filter((p) => p.side === side)
            .map((p, i) => (
              <div
                key={`${p.src}-${i}`}
                className="sticker-art absolute"
                style={{
                  top: p.top,
                  left: p.left,
                  width: p.size,
                  height: p.size,
                  transform: `translate(-50%, -50%) rotate(${p.rotate}deg)`,
                }}
              >
                <Image
                  src={p.src}
                  alt=""
                  fill
                  sizes={`${p.size}px`}
                  className="object-contain"
                  draggable={false}
                />
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}
