import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  IconButton,
} from '@mui/material';
import { styled } from '@mui/material/styles';
// We'll use a simple X character instead of the icon to avoid dependency issues

interface ExperienceData {
  id: number;
  title: string;
  description: string;
  details: string[];
  technologies?: string[];
  duration?: string;
  imageUrl?: string;
}

interface ExperienceModalProps {
  open: boolean;
  onClose: () => void;
  experience: ExperienceData | null;
}

const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    borderRadius: (theme.shape.borderRadius as number) * 2,
    maxWidth: '600px',
    width: '90vw',
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[8],
  },
}));

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  backgroundColor: theme.palette.primary.light,
  color: theme.palette.primary.contrastText,
  fontWeight: 700,
  fontSize: '1.5rem',
  padding: theme.spacing(3),
  position: 'relative',
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',
  right: theme.spacing(1),
  top: theme.spacing(1),
  color: theme.palette.primary.contrastText,
  fontSize: '1.5rem',
  fontWeight: 'bold',
}));

const ContentSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const TechChip = styled(Box)(({ theme }) => ({
  display: 'inline-block',
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  padding: theme.spacing(0.5, 1.5),
  borderRadius: theme.spacing(2),
  fontSize: '0.875rem',
  fontWeight: 500,
  margin: theme.spacing(0.25),
}));

const ExperienceModal: React.FC<ExperienceModalProps> = ({
  open,
  onClose,
  experience,
}) => {
  if (!experience) return null;

  return (
    <StyledDialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      aria-labelledby="experience-dialog-title"
    >
      <StyledDialogTitle id="experience-dialog-title">
        {experience.title}
        <CloseButton onClick={onClose} aria-label="close">
          ×
        </CloseButton>
      </StyledDialogTitle>

      <DialogContent sx={{ padding: 3 }}>
        {experience.imageUrl && (
          <ContentSection>
            <Box
              component="img"
              src={experience.imageUrl}
              alt={experience.title}
              sx={{
                width: '100%',
                maxHeight: '200px',
                objectFit: 'cover',
                borderRadius: 1,
                mb: 2,
              }}
            />
          </ContentSection>
        )}

        <ContentSection>
          <Typography variant="body1" color="text.primary" paragraph>
            {experience.description}
          </Typography>
        </ContentSection>

        {experience.details && experience.details.length > 0 && (
          <ContentSection>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Key Highlights:
            </Typography>
            <Box component="ul" sx={{ pl: 2, mb: 0 }}>
              {experience.details.map((detail, index) => (
                <Typography
                  key={index}
                  component="li"
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 0.5 }}
                >
                  {detail}
                </Typography>
              ))}
            </Box>
          </ContentSection>
        )}

        {experience.technologies && experience.technologies.length > 0 && (
          <ContentSection>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Technologies:
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {experience.technologies.map((tech, index) => (
                <TechChip key={index}>{tech}</TechChip>
              ))}
            </Box>
          </ContentSection>
        )}

        {experience.duration && (
          <ContentSection>
            <Typography variant="body2" color="text.secondary">
              <strong>Duration:</strong> {experience.duration}
            </Typography>
          </ContentSection>
        )}
      </DialogContent>

      <DialogActions sx={{ padding: 3, paddingTop: 0 }}>
        <Button
          onClick={onClose}
          variant="contained"
          color="primary"
          size="large"
        >
          Close
        </Button>
      </DialogActions>
    </StyledDialog>
  );
};

export default ExperienceModal;
