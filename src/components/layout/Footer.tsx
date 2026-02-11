import { observer } from 'mobx-react-lite';
import {
  Box,
  Stack,
  Typography,
} from '@mui/material';
import {
  Code,
} from '@mui/icons-material';

export const Footer = observer(() => {
  return (
    <Box
      sx={{
        width: '100%',
        padding: 2,
        marginTop: 'auto',
        borderTop: '1px solid rgba(229, 231, 235, 0.3)',
        backgroundColor: '#FEFEFE',
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{
          maxWidth: '930px',
          margin: '0 auto',
          paddingX: { xs: 2, sm: 3, md: 4 },
        }}
      >
        {/* Left side - Hebrew prayer text */}
        <Typography
          variant="body2"
          sx={{
            fontSize: '14px',
            color: '#6B7280',
            fontWeight: 500,
            textAlign: 'center',
          }}
        >
          שיתקבלו תפילותנו לרצון
        </Typography>

        {/* Right side - Made with attribution */}
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography
            variant="caption"
            sx={{
              fontSize: '12px',
              color: '#9CA3AF',
              fontWeight: 400,
            }}
          >
            Made with
          </Typography>
          <Code
            sx={{
              fontSize: '14px',
              color: '#6366F1',
            }}
          />
          <Typography
            variant="caption"
            sx={{
              fontSize: '12px',
              color: '#6366F1',
              fontWeight: 600,
            }}
          >
            Vibe-Coding
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
});