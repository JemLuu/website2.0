import { useState, useCallback, useEffect } from 'react';
import { useZoomAnimation } from './useZoomAnimation';

interface UseDragAndGesturesProps {
  canvasWidth: number;
  canvasHeight: number;
}


export const useDragAndGestures = ({ canvasWidth, canvasHeight }: UseDragAndGesturesProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  
  // Calculate initial position to center the view
  const getInitialTranslate = useCallback(() => {
    const centerX = -(canvasWidth - window.innerWidth) / 2;
    const centerY = -(canvasHeight - window.innerHeight) / 2;
    return { x: centerX, y: centerY };
  }, [canvasWidth, canvasHeight]);
  
  const [translate, setTranslate] = useState(getInitialTranslate);
  
  // Simple drag state - no momentum

  // Use zoom animation hook
  const { zoom, isZoomAnimating } = useZoomAnimation({
    initialZoom: 2.0,
    finalZoom: 1.0,
    duration: 2000,
    delay: 500,
  });

  // Helper function to apply boundaries
  const applyBoundaries = useCallback((newX: number, newY: number) => {
    const maxTranslateX = 0;
    const minTranslateX = -(canvasWidth - window.innerWidth);
    const maxTranslateY = 0;
    const minTranslateY = -(canvasHeight - window.innerHeight);
    
    return {
      x: Math.max(minTranslateX, Math.min(maxTranslateX, newX)),
      y: Math.max(minTranslateY, Math.min(maxTranslateY, newY)),
    };
  }, [canvasWidth, canvasHeight]);

  // No momentum - just simple drag


  // Mouse event handlers
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    // Prevent interaction during zoom animation
    if (isZoomAnimating) return;
    
    setIsDragging(true);
    setDragStart({
      x: e.clientX - translate.x,
      y: e.clientY - translate.y,
    });
  }, [translate, isZoomAnimating]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const newTranslateX = e.clientX - dragStart.x;
    const newTranslateY = e.clientY - dragStart.y;
    
    setTranslate(applyBoundaries(newTranslateX, newTranslateY));
  }, [isDragging, dragStart, applyBoundaries]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Wheel event handler for trackpad scrolling
  const handleWheel = useCallback((e: React.WheelEvent) => {
    // Prevent default browser behavior (including back/forward navigation)
    e.preventDefault();
    e.stopPropagation();
    
    // Prevent interaction during zoom animation
    if (isZoomAnimating) return;
    
    // Scale down the delta for smoother scrolling
    const scrollSensitivity = 1.0;
    const deltaX = e.deltaX * scrollSensitivity;
    const deltaY = e.deltaY * scrollSensitivity;
    
    // Apply the scroll delta to the current translate position
    const newTranslateX = translate.x - deltaX;
    const newTranslateY = translate.y - deltaY;
    
    setTranslate(applyBoundaries(newTranslateX, newTranslateY));
  }, [translate, applyBoundaries, isZoomAnimating]);

  // Touch event handlers for mobile devices
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    // Prevent interaction during zoom animation
    if (isZoomAnimating) return;
    
    // Prevent multi-touch gestures (pinch-to-zoom)
    if (e.touches.length > 1) {
      e.preventDefault();
      return;
    }
    
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      setIsDragging(true);
      setDragStart({
        x: touch.clientX - translate.x,
        y: touch.clientY - translate.y,
      });
    }
  }, [translate, isZoomAnimating]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    // Prevent multi-touch gestures (pinch-to-zoom)
    if (e.touches.length > 1) {
      e.preventDefault();
      return;
    }
    
    if (!isDragging || e.touches.length !== 1) return;
    
    e.preventDefault();
    const touch = e.touches[0];
    const newTranslateX = touch.clientX - dragStart.x;
    const newTranslateY = touch.clientY - dragStart.y;
    
    setTranslate(applyBoundaries(newTranslateX, newTranslateY));
  }, [isDragging, dragStart, applyBoundaries]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Add global event listeners to prevent browser navigation
  useEffect(() => {
    const preventNavigation = (e: WheelEvent) => {
      // Prevent horizontal scrolling from triggering browser navigation
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
      }
    };

    const preventTouchNavigation = (e: TouchEvent) => {
      // Prevent touch gestures from triggering browser navigation and zoom
      if (e.touches.length > 1) {
        e.preventDefault(); // Prevent pinch-to-zoom and other multi-touch gestures
      }
    };

    // Add passive: false to ensure preventDefault works
    document.addEventListener('wheel', preventNavigation, { passive: false });
    document.addEventListener('touchstart', preventTouchNavigation, { passive: false });
    document.addEventListener('touchmove', preventTouchNavigation, { passive: false });

    return () => {
      document.removeEventListener('wheel', preventNavigation);
      document.removeEventListener('touchstart', preventTouchNavigation);
      document.removeEventListener('touchmove', preventTouchNavigation);
    };
  }, []);

  // No cleanup needed - no momentum animations

  return {
    // State
    isDragging,
    translate,
    zoom,
    isZoomAnimating,
    
    // Event handlers
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleMouseLeave,
    handleWheel,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  };
};
