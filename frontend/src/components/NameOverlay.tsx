import React from 'react';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

const OverlayContainer = styled(Box)(() => ({
  position: 'fixed',
  top: '24px',
  left: '24px',
  zIndex: 1000,
  pointerEvents: 'none', // Allow clicks to pass through
}));

const NameOverlay: React.FC = () => {
  return (
    <OverlayContainer>
      <Typography
        variant="h3"
        sx={{
          color: '#000000',
          fontFamily: "'Londrina Solid', cursive",
          fontWeight: 400,
          fontSize: '1.8rem',
          letterSpacing: '0.02em',
          userSelect: 'none',
        }}
      >
        Jeremy Luu
      </Typography>
    </OverlayContainer>
  );
};

export default NameOverlay;
