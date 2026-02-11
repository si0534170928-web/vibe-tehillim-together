import { observer } from 'mobx-react-lite';
import {
  Box,
  Container,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import { MenuBook, AutoAwesome } from '@mui/icons-material';

export const Header = observer(() => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        position: 'fixed',
        top: '20px',
        left: 0,
        right: 0,
        width: '100%',
        height: '80px',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid rgba(251, 146, 60, 0.2)',
        boxShadow: '0px 4px 10px rgba(251, 146, 60, 0.08)',
        zIndex: 100,
      }}
    >
      <Box sx={{ height: '100%', paddingX: 2 }}>
        <Stack
          direction="row-reverse"
          spacing={3}
          alignItems="center"
          justifyContent="center"
          sx={{ height: '100%' }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              backgroundColor: '#FDB462',
              borderRadius: theme.spacing(2),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0px 4px 12px rgba(253, 180, 98, 0.2)',
            }}
          >
            <MenuBook
              sx={{
                fontSize: '1.5rem',
                color: '#FFFFFF',
              }}
            />
          </Box>

          <Stack spacing={0.5} alignItems="center">
            <Typography
              variant="h4"
              sx={{
                fontSize: '1.75rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #FB923C 0%, #D97706 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1.2,
                textAlign: 'center',
              }}
            >
              תהילים ביחד
            </Typography>

            <Stack direction="row" spacing={1} alignItems="center">
              <AutoAwesome
                sx={{
                  fontSize: '1rem',
                  color: '#757575',
                }}
              />
              <Typography
                variant="body2"
                sx={{
                  fontSize: '0.9rem',
                  color: '#757575',
                  fontWeight: 500,
                  textAlign: 'center',
                }}
              >
                הגרלת פרקי תהילים
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
});