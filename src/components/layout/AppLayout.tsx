import { ReactNode } from 'react';
import { observer } from 'mobx-react-lite';
import {
  Box,
  Stack,
  LinearProgress,
  Chip,
  Typography,
  useTheme,
} from '@mui/material';
import { TrendingUp, GroupWork } from '@mui/icons-material';

interface AppLayoutProps {
  children: ReactNode;
  totalSections?: number;
  completedSections?: number;
  completedCycles?: number;
  activeUsers?: number;
}

export const AppLayout = observer(({
  children,
  totalSections = 150,
  completedSections = 0,
  completedCycles = 0,
  activeUsers = 0,
}: AppLayoutProps) => {
  const theme = useTheme();
  const progressPercentage = (completedSections / totalSections) * 100;
  const currentCycleProgress = completedSections % totalSections;
  
  return (
    <Box sx={{ minHeight: 'calc(100vh - 120px)', backgroundColor: 'background.default' }}>
      <Box
        sx={{
          backgroundColor: 'background.paper',
          borderBottom: `1px solid ${theme.palette.vibe.purple[100]}`,
          paddingY: 2,
        }}
      >
        <Box sx={{ paddingX: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center">
              <Chip
                icon={<TrendingUp />}
                label={`מחזור ${completedCycles}`}
                sx={{
                  backgroundColor: theme.palette.vibe.green[100],
                  color: theme.palette.vibe.green[700],
                  fontWeight: 600,
                }}
              />
              <Chip
                icon={<GroupWork />}
                label={`${activeUsers} משתתפים`}
                sx={{
                  backgroundColor: theme.palette.vibe.yellow[100],
                  color: theme.palette.vibe.yellow[700],
                  fontWeight: 600,
                }}
              />
            </Stack>

            <Stack spacing={1} sx={{ flex: 1, maxWidth: 400 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                  התקדמות כוללת: {completedSections} מתוך {totalSections} קטעים
                </Typography>
                <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
                  {progressPercentage.toFixed(1)}%
                </Typography>
              </Stack>
              
              <LinearProgress
                variant="determinate"
                value={progressPercentage}
                sx={{
                  height: 8,
                  backgroundColor: theme.palette.vibe.purple[100],
                  '& .MuiLinearProgress-bar': {
                    background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  },
                }}
              />
              
              {completedCycles > 0 && (
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    מחזור נוכחי: {currentCycleProgress} קטעים
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 600 }}>
                    {completedCycles} מחזורים הושלמו
                  </Typography>
                </Stack>
              )}
            </Stack>
          </Stack>
        </Box>
      </Box>

      <Box
        sx={{ 
          paddingTop: 4,
          paddingBottom: 4,
          paddingX: 2,
        }}
      >
        <Box
          sx={{
            minHeight: 'calc(100vh - 300px)',
            background: `linear-gradient(135deg, ${theme.palette.vibe.purple[50]} 0%, ${theme.palette.background.default} 100%)`,
            borderRadius: 3,
            padding: { xs: 2, sm: 3, md: 4 },
            boxShadow: '0px 8px 32px rgba(124, 58, 237, 0.08)',
            border: `1px solid ${theme.palette.vibe.purple[100]}`,
          }}
        >
          {children}
        </Box>
      </Box>

      <Box
        component="footer"
        sx={{
          backgroundColor: 'background.paper',
          borderTop: `1px solid ${theme.palette.vibe.purple[100]}`,
          paddingY: 3,
          marginTop: 'auto',
        }}
      >
        <Box sx={{ paddingX: 2 }}>
          <Typography 
            variant="body2" 
            align="center" 
            sx={{ 
              color: 'text.secondary',
              fontWeight: 500,
            }}
          >
            פלטפורמת קריאה שיתופית • Vibe Coding © 2026
          </Typography>
        </Box>
      </Box>
    </Box>
  );
});