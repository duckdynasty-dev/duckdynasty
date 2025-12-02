import { cn } from "@/lib/utils";
import { jersey } from "@/public/fonts";
import React from "react";
import PixelDescriptions from "../pixel-description";

export function NavWithSlider({
  nav,
  activeIndex,
  onJump,
}: {
  nav: { name: string; offset: number }[];
  activeIndex: number;
  onJump: (offset: number) => void;
}) {
  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  const btnRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = React.useState<{
    x: number;
    y: number;
    w: number;
    h: number;
  }>({
    x: 0,
    y: 0,
    w: 0,
    h: 0,
  });

  const measure = React.useCallback(() => {
    const wrap = wrapRef.current;
    const el = btnRefs.current[activeIndex];
    if (!wrap || !el) return;

    const wrapRect = wrap.getBoundingClientRect();
    const rect = el.getBoundingClientRect();

    setPill({
      x: Math.round(rect.left - wrapRect.left),
      y: Math.round(rect.top - wrapRect.top),
      w: Math.round(rect.width),
      h: Math.round(rect.height),
    });
  }, [activeIndex]);

  React.useLayoutEffect(() => {
    measure();
  }, [measure, nav.length]);

  React.useEffect(() => {
    const ro = new ResizeObserver(measure);
    if (wrapRef.current) ro.observe(wrapRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const activeItem = nav[activeIndex];

  return (
    <div
      ref={wrapRef}
      className="relative flex flex-wrap justify-center items-center gap-2"
    >
      {/* Sliding pill (highlight) */}
      {activeItem?.name !== "" && (
        <div
          className={cn(
            "hover:border-[#1B1D28] hover:bg-[var(--accent-03,#FFA413)] hover:shadow-[0_4px_0_0_#1B1D28] hover:text-dark",
            "absolute border-2 border-[#1B1D28] bg-[var(--accent-03,#FFA413)] shadow-[0_4px_0_0_#1B1D28]"
          )}
          style={{
            left: 0,
            top: 0,
            transform: `translate3d(${pill.x}px, ${pill.y}px, 0)`,
            width: `${pill.w}px`,
            height: `${pill.h}px`,
            transition:
              "transform 220ms cubic-bezier(.2,.9,.2,1), width 220ms cubic-bezier(.2,.9,.2,1), height 220ms cubic-bezier(.2,.9,.2,1)",
            willChange: "transform,width,height",
            zIndex: 0,
          }}
        />
      )}

      {nav.map((item, i) => {
        const isActive = i === activeIndex;
        return (
          <button
            key={`${item.name}-${i}`}
            ref={(el: HTMLButtonElement | null) => {
              btnRefs.current[i] = el;
            }}
            onClick={() => onJump(item.offset)}
            className={cn(
              jersey.className,
              "ty-title xl:ty-h6 py-1 px-3 border-2 relative",
              "ease-out duration-200 active:translate-y-[4px] active:shadow-none",
              "border-transparent bg-transparent",
              isActive ? "text-dark" : "text-accent-01",
              "hover:text-dark"
            )}
            style={{ zIndex: 1 }}
            aria-current={isActive ? "page" : undefined}
            data-active={isActive ? "true" : "false"}
          >
            {isActive ? (
              item.name
            ) : (
              <PixelDescriptions
                text={item.name}
                className={"text-accent-01"}
                color={"#1b1d28"}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
