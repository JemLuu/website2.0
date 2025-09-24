import { useState, useRef, useCallback, useEffect } from 'react';

interface UseZoomAnimationProps {
  initialZoom?: number;
  finalZoom?: number;
  duration?: number;
  delay?: number;
}

export const useZoomAnimation = ({
  initialZoom = 2.0,
  finalZoom = 1.0,
  duration = 2000,
  delay = 500,
}: UseZoomAnimationProps = {}) => {
  // Zoom animation state
  const [zoom, setZoom] = useState(initialZoom);
  const [isZoomAnimating, setIsZoomAnimating] = useState(true);
  const zoomAnimationRef = useRef<number | null>(null);
  const zoomStartTime = useRef<number>(Date.now() + delay);

  // Zoom animation function
  const animateZoom = useCallback(() => {
    if (!isZoomAnimating) return;

    const currentTime = Date.now();
    const elapsed = currentTime - zoomStartTime.current;

    if (elapsed < 0) {
      // Still in delay period
      zoomAnimationRef.current = requestAnimationFrame(animateZoom);
      return;
    }

    if (elapsed >= duration) {
      // Animation complete
      setZoom(finalZoom);
      setIsZoomAnimating(false);
      if (zoomAnimationRef.current) {
        cancelAnimationFrame(zoomAnimationRef.current);
        zoomAnimationRef.current = null;
      }
      return;
    }

    // Easing function (ease-out cubic)
    const progress = elapsed / duration;
    const easeOut = 1 - Math.pow(1 - progress, 3);
    
    // Interpolate from initialZoom to finalZoom
    const zoomRange = initialZoom - finalZoom;
    const currentZoom = initialZoom - (zoomRange * easeOut);
    setZoom(currentZoom);

    zoomAnimationRef.current = requestAnimationFrame(animateZoom);
  }, [isZoomAnimating, initialZoom, finalZoom, duration]);

  // Start zoom animation on mount
  useEffect(() => {
    zoomAnimationRef.current = requestAnimationFrame(animateZoom);
    
    return () => {
      if (zoomAnimationRef.current) {
        cancelAnimationFrame(zoomAnimationRef.current);
      }
    };
  }, [animateZoom]);

  // Cleanup animation frame on unmount
  useEffect(() => {
    return () => {
      if (zoomAnimationRef.current) {
        cancelAnimationFrame(zoomAnimationRef.current);
      }
    };
  }, []);

  // Manual control functions
  const stopZoomAnimation = useCallback(() => {
    if (zoomAnimationRef.current) {
      cancelAnimationFrame(zoomAnimationRef.current);
      zoomAnimationRef.current = null;
    }
    setIsZoomAnimating(false);
  }, []);

  const resetZoomAnimation = useCallback(() => {
    setZoom(initialZoom);
    setIsZoomAnimating(true);
    zoomStartTime.current = Date.now() + delay;
    zoomAnimationRef.current = requestAnimationFrame(animateZoom);
  }, [initialZoom, delay, animateZoom]);

  return {
    zoom,
    isZoomAnimating,
    stopZoomAnimation,
    resetZoomAnimation,
  };
};
