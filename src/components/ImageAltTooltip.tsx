import { useEffect, useRef, useState } from 'react';

interface TooltipState {
  visible: boolean;
  text: string;
  x: number;
  y: number;
}

const TOOLTIP_MAX_WIDTH = 300;
const TOOLTIP_EST_HEIGHT = 88;
const VIEWPORT_PADDING = 12;
const CURSOR_OFFSET_X = 14;
const CURSOR_OFFSET_Y = 18;

function clampPosition(clientX: number, clientY: number, width: number, height: number) {
  let x = clientX + CURSOR_OFFSET_X;
  let y = clientY + CURSOR_OFFSET_Y;

  if (x + width + VIEWPORT_PADDING > window.innerWidth) {
    x = clientX - width - CURSOR_OFFSET_X;
  }
  if (x < VIEWPORT_PADDING) {
    x = VIEWPORT_PADDING;
  }

  if (y + height + VIEWPORT_PADDING > window.innerHeight) {
    y = clientY - height - CURSOR_OFFSET_Y;
  }
  if (y < VIEWPORT_PADDING) {
    y = VIEWPORT_PADDING;
  }

  return { x, y };
}

function findHoveredImage(clientX: number, clientY: number): HTMLImageElement | null {
  const stack = document.elementsFromPoint(clientX, clientY);
  for (const el of stack) {
    // Stop searching behind a modal dialog backdrop when modal is open
    if (el instanceof HTMLElement && el.getAttribute('role') === 'dialog') {
      break;
    }
    if (el instanceof HTMLImageElement) {
      if (el.getAttribute('aria-hidden') === 'true') continue;
      const alt = el.alt.trim();
      if (alt.length > 0) return el;
    }
  }
  return null;
}

/**
 * Displays a translucent dark floating tooltip showing the hovered image's SEO alt text
 * across every page without wrapping or altering any <img> layout or attributes.
 */
export function ImageAltTooltip() {
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    text: '',
    x: 0,
    y: 0,
  });
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const hide = () => {
      pointerRef.current = null;
      setTooltip((prev) => (prev.visible ? { ...prev, visible: false } : prev));
    };

    const update = () => {
      rafRef.current = null;
      const pt = pointerRef.current;
      if (!pt) return;

      const img = findHoveredImage(pt.x, pt.y);
      if (!img) {
        setTooltip((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }

      const text = img.alt.trim();
      const rect = tooltipRef.current?.getBoundingClientRect();
      const width = rect?.width ? Math.min(rect.width, TOOLTIP_MAX_WIDTH) : TOOLTIP_MAX_WIDTH;
      const height = rect?.height || TOOLTIP_EST_HEIGHT;
      const { x, y } = clampPosition(pt.x, pt.y, width, height);

      setTooltip((prev) =>
        prev.visible && prev.text === text && Math.abs(prev.x - x) < 1 && Math.abs(prev.y - y) < 1
          ? prev
          : { visible: true, text, x, y }
      );
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        hide();
        return;
      }
      pointerRef.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(update);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') hide();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', hide, { passive: true, capture: true });
    document.addEventListener('mouseleave', hide);
    window.addEventListener('blur', hide);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', hide, true);
      document.removeEventListener('mouseleave', hide);
      window.removeEventListener('blur', hide);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div
      ref={tooltipRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[9999] pointer-events-none max-w-[300px] px-3.5 py-2 rounded-lg bg-deep-navy/85 backdrop-blur-md border border-turquoise/35 text-white font-body text-label-sm leading-snug shadow-xl transition-opacity duration-200 ease-out will-change-transform ${
        tooltip.visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        transform: `translate3d(${tooltip.x}px, ${tooltip.y}px, 0)`,
      }}
    >
      {tooltip.text}
    </div>
  );
}
