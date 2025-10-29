import React, { useEffect, useRef } from "react";

interface ScrollControllerProps {
  currentService: number;
  setCurrentService: React.Dispatch<React.SetStateAction<number>>;
  servicesTotal: number;
  onExitServicesDown: () => void;
  onExitServicesUp: () => void;
  bypass?: boolean; // <-- NOVO: se true, ignora o lock/scroll falso
}

const ScrollController: React.FC<ScrollControllerProps> = ({
  currentService,
  setCurrentService,
  servicesTotal,
  onExitServicesDown,
  onExitServicesUp,
  bypass = false,
}) => {
  const inServicesRef = useRef(false);
  const exitingRef = useRef(false);
  const isThrottled = useRef(false);
  const touchStartY = useRef<number | null>(null);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const lockScroll = () => {
    if (bypass) return; // 🚀 ignora lock se for navegação pela taskbar
    inServicesRef.current = true;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
  };

  const unlockScroll = () => {
    inServicesRef.current = false;
    document.body.style.overflow = "auto";
    document.documentElement.style.overflow = "auto";
  };

  const handleSlideChange = (dir: "up" | "down") => {
    if (isThrottled.current) return;

    if (dir === "down") {
      if (currentService < servicesTotal - 1) {
        setCurrentService((s) => Math.min(s + 1, servicesTotal - 1));
      } else {
        exitingRef.current = true;
        unlockScroll();
        onExitServicesDown();
        setTimeout(() => scrollToId("tech"), 80);
      }
    } else {
      if (currentService > 0) {
        setCurrentService((s) => Math.max(s - 1, 0));
      } else {
        exitingRef.current = true;
        unlockScroll();
        onExitServicesUp();
        setTimeout(() => scrollToId("hero"), 80);
      }
    }

    isThrottled.current = true;
    setTimeout(() => (isThrottled.current = false), 650);
  };

  useEffect(() => {
    const servicesEl = document.getElementById("services");
    if (!servicesEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (bypass) return; // 🚀 se bypass ativo, ignora
          if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
            if (!exitingRef.current) {
              servicesEl.scrollIntoView({ behavior: "smooth", block: "center" });
              lockScroll();
            }
          } else {
            exitingRef.current = false;
            unlockScroll();
          }
        });
      },
      { threshold: [0.6, 0.9] }
    );

    observer.observe(servicesEl);

    return () => {
      observer.disconnect();
      unlockScroll();
    };
  }, [bypass]);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (!inServicesRef.current || bypass) return;
      if (e.cancelable) e.preventDefault();
      handleSlideChange(e.deltaY > 0 ? "down" : "up");
    };

    const onTouchStart = (e: TouchEvent) => {
      if (!inServicesRef.current || bypass) return;
      touchStartY.current = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!inServicesRef.current || bypass || touchStartY.current === null) return;
      const deltaY = touchStartY.current - e.changedTouches[0].clientY;
      touchStartY.current = null;
      if (Math.abs(deltaY) < 40) return;
      handleSlideChange(deltaY > 0 ? "down" : "up");
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!inServicesRef.current || bypass) return;
      if (["ArrowDown", "PageDown"].includes(e.key)) {
        e.preventDefault();
        handleSlideChange("down");
      } else if (["ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        handleSlideChange("up");
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: false });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [currentService, servicesTotal, onExitServicesDown, onExitServicesUp, bypass]);

  return null;
};

export default ScrollController;
