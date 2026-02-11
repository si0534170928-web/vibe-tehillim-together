import { observer } from 'mobx-react-lite';
import {
  Box,
  Button,
  Typography,
  Stack,
  useTheme,
} from '@mui/material';
import { MenuBook } from '@mui/icons-material';

interface ActionButtonProps {
  onStartReading: () => void;
}

export const ActionButton = observer(({ onStartReading }: ActionButtonProps) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)',
        borderRadius: 4,
        padding: 4,
        textAlign: 'center',
        boxShadow: '0px 8px 32px rgba(245, 158, 11, 0.25)',
        border: '1px solid #FDE68A',
      }}
    >
      <Stack spacing={3} alignItems="center">
        <Box
          sx={{
            width: 64,
            height: 64,
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            borderRadius: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(8px)',
          }}
        >
          <MenuBook
            sx={{
              fontSize: '2rem',
              color: '#FFFFFF',
            }}
          />
        </Box>
        
        <Stack spacing={1} alignItems="center">
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: '#FFFFFF',
              fontSize: '2rem',
              lineHeight: 1.2,
            }}
          >
            תחלים ביחד
          </Typography>
          
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.9)',
              fontWeight: 500,
              fontSize: '1.125rem',
            }}
          >
            הגרלת פרקי תהילים
          </Typography>
        </Stack>
        
        <Button
          variant="contained"
          size="large"
          onClick={onStartReading}
          sx={{
            backgroundColor: '#FFFFFF',
            color: '#F59E0B',
            borderRadius: 3,
            paddingX: 4,
            paddingY: 1.5,
            fontWeight: 600,
            fontSize: '1.125rem',
            boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
            '&:hover': {
              backgroundColor: '#F9FAFB',
              boxShadow: '0px 6px 16px rgba(0, 0, 0, 0.15)',
              transform: 'translateY(-2px)',
            },
          }}
        >
          התחל עכשיו
        </Button>
      </Stack>
    </Box>
  );
});