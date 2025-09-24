import React, { useState } from 'react';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import DraggableCanvas from './components/DraggableCanvas';
import Circle from './components/Circle';
import NameOverlay from './components/NameOverlay';
import ExperienceModal from './components/ExperienceModal';
import { experiences, type Experience } from './data/experiences';
import theme from './theme/theme';

function App() {
  // Modal state
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleCircleClick = (experienceId: number) => {
    const experience = experiences.find(exp => exp.id === experienceId);
    if (experience) {
      setSelectedExperience(experience);
      setModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedExperience(null);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
        <NameOverlay />
        <DraggableCanvas canvasWidth={2500} canvasHeight={2000}>
          {experiences.map((experience) => (
            <Circle
              key={experience.id}
              x={experience.x}
              y={experience.y}
              size={experience.size}
              title={experience.title}
              imageUrl={experience.imageUrl}
              onClick={() => handleCircleClick(experience.id)}
            />
          ))}
        </DraggableCanvas>
        <ExperienceModal
          open={modalOpen}
          onClose={handleCloseModal}
          experience={selectedExperience}
        />
      </Box>
    </ThemeProvider>
  );
}

export default App;
