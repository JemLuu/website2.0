import React, { useRef } from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useDragAndGestures } from '../hooks/useDragAndGestures';

interface DraggableCanvasProps {
  children: React.ReactNode;
  canvasWidth?: number;
  canvasHeight?: number;
}

const CanvasContainer = styled(Box)(({ theme }) => ({
  width: '100vw',
  height: '100vh',
  overflow: 'hidden',
  backgroundColor: theme.palette.background.default,
  position: 'relative',
  userSelect: 'none',
  // Prevent all default touch and scroll behaviors
  touchAction: 'none',
  // Prevent overscroll behavior (rubber band effect and navigation)
  overscrollBehavior: 'none',
  overscrollBehaviorX: 'none',
  overscrollBehaviorY: 'none',
  // Webkit specific overscroll prevention
  WebkitOverscrollBehavior: 'none',
  // Add webkit scrolling for smooth momentum on Safari
  WebkitOverflowScrolling: 'touch',
  // Additional zoom prevention
  '-webkit-user-select': 'none',
  '-moz-user-select': 'none',
  '-ms-user-select': 'none',
  '-webkit-touch-callout': 'none',
  '-webkit-tap-highlight-color': 'transparent',
}));

const Canvas = styled(Box, {
  shouldForwardProp: (prop) => !['canvasWidth', 'canvasHeight', 'isDragging', 'isZoomAnimating'].includes(prop as string),
})<{ canvasWidth: number; canvasHeight: number; isDragging: boolean; isZoomAnimating: boolean }>(({ theme, isDragging, isZoomAnimating }) => ({
  position: 'relative',
  background: `linear-gradient(
    135deg,
    ${theme.palette.background.default} 0%,
    ${theme.palette.background.paper} 25%,
    ${theme.palette.background.default} 50%,
    ${theme.palette.surface.main} 75%,
    ${theme.palette.background.default} 100%
  )`,
  backgroundImage: `
    radial-gradient(circle at 20% 50%, ${theme.palette.primary.main}08 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, ${theme.palette.primary.main}08 0%, transparent 50%),
    radial-gradient(circle at 40% 80%, ${theme.palette.primary.main}08 0%, transparent 50%)
  `,
  transition: isZoomAnimating ? 'none' : 'transform 0.1s ease-out',
  cursor: isDragging ? 'grabbing' : 'grab',
}));

const DraggableCanvas: React.FC<DraggableCanvasProps> = ({
  children,
  canvasWidth = 2500,
  canvasHeight = 2000,
}) => {
  const canvasRef = useRef<HTMLDivElement>(null);
  
  // Use custom hook for all drag and gesture handling
  const {
    isDragging,
    translate,
    zoom,
    isZoomAnimating,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleMouseLeave,
    handleWheel,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  } = useDragAndGestures({ canvasWidth, canvasHeight });

  return (
    <CanvasContainer
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <Canvas
        ref={canvasRef}
        canvasWidth={canvasWidth}
        canvasHeight={canvasHeight}
        isDragging={isDragging}
        isZoomAnimating={isZoomAnimating}
        style={{
          width: `${canvasWidth}px`,
          height: `${canvasHeight}px`,
          transform: `translate(${translate.x}px, ${translate.y}px) scale(${1/zoom})`,
          transformOrigin: 'center center',
        }}
      >
        {children}
      </Canvas>
    </CanvasContainer>
  );
};

export default DraggableCanvas;
