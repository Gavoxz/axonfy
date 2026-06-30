import { useRef, useState } from 'react';

interface SwipeReturn {
  /** Current X translation in pixels (0 to -110). */
  dx: number;
  /** Whether the row is currently swiped open. */
  isOpen: boolean;
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onTouchEnd: () => void;
  /** Snap the row back to its closed position. */
  close: () => void;
}

/**
 * Provides swipe-to-reveal gesture state for SwipeRow.
 * Swipe left > 55px to open action buttons, swipe back to close.
 */
export function useSwipe(): SwipeReturn {
  const startX = useRef(0);
  const [dx, setDx] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const delta = e.touches[0].clientX - startX.current;
    setDx(Math.max(-110, Math.min(0, delta)));
  };

  const onTouchEnd = () => {
    const open = dx < -55;
    setIsOpen(open);
    setDx(open ? -110 : 0);
  };

  const close = () => {
    setIsOpen(false);
    setDx(0);
  };

  return { dx, isOpen, onTouchStart, onTouchMove, onTouchEnd, close };
}
