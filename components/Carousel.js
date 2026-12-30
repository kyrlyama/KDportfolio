import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Универсальная карусель.
 *
 * props:
 *  - images: string[]
 *  - alt: string
 *  - aspect: "landscape" | "phone" | "square"
 *  - tight?: boolean
 *  - ariaLabel?: string
 *  - whiteFrameFor?: string[]   // ← НОВОЕ
 */
export default function Carousel({
  images = [],
  alt = "",
  aspect = "landscape",
  tight = false,
  showControls = true,
  ariaLabel = "Image carousel",
  whiteFrameFor = [],
}) {
  const len = images?.length ?? 0;
  const [idx, setIdx] = useState(0);
  const [coarse, setCoarse] = useState(false);
  const boxRef = useRef(null);
  const touchRef = useRef({ x: 0, y: 0 });

  const imagesKey = useMemo(
    () => (Array.isArray(images) ? images.join("|") : ""),
    [images],
  );
  useEffect(() => setIdx(0), [imagesKey]);

  useEffect(() => {
    if (typeof window !== "undefined" && typeof matchMedia === "function") {
      try {
        setCoarse(matchMedia("(pointer:coarse)").matches);
      } catch {}
    }
  }, []);

  if (!len) return null;

  const prev = () => setIdx((i) => (i - 1 + len) % len);
  const next = () => setIdx((i) => (i + 1) % len);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touchRef.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - touchRef.current.x;
    const dy = t.clientY - touchRef.current.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 30) {
      if (dx > 0) prev();
      else next();
    }
  };

  // current image and whether it needs a white frame behind it
  const currentSrc = images[idx];
  const useWhiteFrame =
    Array.isArray(whiteFrameFor) && whiteFrameFor.includes(currentSrc);

  const frame = {
    position: "relative",
    width: "100%",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "var(--shadow-card)",
    background: useWhiteFrame ? "var(--surface-1)" : "transparent",
    padding: useWhiteFrame ? 18 : 0,
  };

  const usePad = aspect === "phone" || !tight;
  const ratio =
    aspect === "phone" ? 19.5 / 9 : aspect === "square" ? 1 : 10 / 16;
  const pad = { width: "100%", paddingTop: `${ratio * 100}%` };
  const fill = {
    position: "absolute",
    inset: 0,
    objectFit: "contain",
    display: "block",
  };

  const btnSize = coarse ? 44 : 34;
  const btnFont = coarse ? 22 : 18;
  const btn = (side) => ({
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    [side]: 10,
    width: btnSize,
    height: btnSize,
    borderRadius: "50%",
    display: "grid",
    placeItems: "center",
    border: "none",
    cursor: "pointer",
    background: "var(--scrim)",
    color: "var(--inverse-ink)",
    fontSize: btnFont,
    lineHeight: 1,
    zIndex: 2,
  });

  const hasNavigation = showControls && len > 1;

  return (
    <div
      ref={boxRef}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      style={frame}
    >
      {hasNavigation && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={prev}
            style={btn("left")}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={next}
            style={btn("right")}
          >
            ›
          </button>
        </>
      )}

      {hasNavigation ? (
        <div
          aria-label="Choose image"
          style={{
            position: "absolute",
            left: "50%",
            bottom: 10,
            zIndex: 3,
            display: "flex",
            gap: 7,
            transform: "translateX(-50%)",
          }}
        >
          {images.map((src, dotIndex) => (
            <button
              key={src}
              type="button"
              aria-label={`Show image ${dotIndex + 1}`}
              aria-current={dotIndex === idx ? "true" : undefined}
              onClick={() => setIdx(dotIndex)}
              style={{
                width: coarse ? 12 : 9,
                height: coarse ? 12 : 9,
                padding: 0,
                border: 0,
                borderRadius: "999px",
                background:
                  dotIndex === idx
                    ? "var(--inverse-ink)"
                    : "color-mix(in srgb, var(--inverse-ink) 45%, transparent)",
                boxShadow: "0 0 0 1px var(--line-strong)",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      ) : null}

      {usePad ? (
        <>
          <div style={pad} />
          <Image
            src={currentSrc}
            alt={alt}
            fill
            sizes="(max-width: 480px) 100vw, (max-width: 880px) 90vw, 720px"
            style={fill}
            priority={false}
          />
        </>
      ) : (
        <Image
          src={currentSrc}
          alt={alt}
          width={1600}
          height={900}
          sizes="(max-width: 480px) 100vw, (max-width: 880px) 90vw, 720px"
          style={{ width: "100%", height: "auto", display: "block" }}
          priority={false}
        />
      )}
    </div>
  );
}
