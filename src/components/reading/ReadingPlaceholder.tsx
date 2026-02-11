import { observer } from 'mobx-react-lite';
import {
  Box,
  Typography,
} from '@mui/material';
import {
  MenuBook,
} from '@mui/icons-material';

export const ReadingPlaceholder = observer(() => {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: '930px',
        margin: '0 auto',
        paddingX: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 4,
        }}
      >
        {/* Left side - empty */}
        <Box />

        {/* Right side - placeholder */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '400px',
            backgroundColor: '#FFFFFF',
            border: '3px dashed #E5E7EB',
            borderRadius: '0.75rem',
            padding: '2rem',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              textAlign: 'center',
            }}
          >
            <MenuBook
              sx={{
                fontSize: '64px',
                color: '#D1D5DB',
              }}
            />

            <Typography
              variant="h6"
              sx={{
                fontSize: '18px',
                fontWeight: 600,
                color: '#6B7280',
                marginTop: '1rem',
              }}
            >
              עדיין לא נבחרו פרקים לקריאה
            </Typography>

            <Typography
              variant="body2"
              sx={{
                fontSize: '14px',
                color: '#9CA3AF',
                marginTop: '0.5rem',
              }}
            >
              הגרילו פרק כדי להתחיל
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
});
