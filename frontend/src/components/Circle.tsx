import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { styled } from '@mui/material/styles';

interface CircleProps {
  x: number; // X position on the background grid
  y: number; // Y position on the background grid
  size?: number; // Circle diameter in pixels (default: 120)
  imageUrl?: string; // Optional image to display in the circle
  title?: string; // Optional title/label
  onClick?: () => void; // Optional click handler
}

const CircleContainer = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'size',
})<{ size: number }>(({ theme, size }) => ({
  position: 'absolute',
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: '50%',
  backgroundColor: theme.palette.background.paper,
  border: `3px solid ${theme.palette.primary.main}`,
  cursor: 'pointer',
  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  // Custom shadow on bottom-right
  boxShadow: `
    ${theme.shadows[2]},
    4px 4px 4px rgba(0, 0, 0, 0.15)
  `,
  '&:hover': {
    transform: 'scale(1.05)',
    boxShadow: `
      ${theme.shadows[3]},
      8px 8px 16px rgba(0, 0, 0, 0.2)
    `,
  },
}));

const CircleImage = styled('img')(() => ({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  borderRadius: '50%',
}));

const CirclePlaceholder = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%',
  background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.surface.main} 100%)`,
}));

const Circle: React.FC<CircleProps> = ({
  x,
  y,
  size = 120,
  imageUrl,
  title,
  onClick
}) => {
  const theme = useTheme();

  return (
    <CircleContainer
      size={size}
      style={{
        left: `${x}px`,
        top: `${y}px`,
      }}
      onClick={onClick}
      title={title}
    >
      {imageUrl ? (
        <CircleImage src={imageUrl} alt={title || 'Circle content'} />
      ) : (
        <CirclePlaceholder>
          {title && (
            <Typography
              variant="body2"
              sx={{
                fontSize: Math.max(10, size * 0.1),
                fontWeight: 600,
                color: theme.palette.text.primary,
                textAlign: 'center',
                padding: 1,
                lineHeight: 1.2,
              }}
            >
              {title}
            </Typography>
          )}
        </CirclePlaceholder>
      )}
    </CircleContainer>
  );
};

export default Circle;
