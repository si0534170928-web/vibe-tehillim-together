import React from 'react';
import { observer } from 'mobx-react-lite';
import {
  Grid,
  Paper,
  Typography,
  Stack,
  Box,
} from '@mui/material';
import {
  EmojiEventsOutlined,
  Shuffle,
  CheckCircleOutlined,
  MenuBookOutlined,
} from '@mui/icons-material';

interface StatsCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: 'purple' | 'yellow' | 'green' | 'blue';
}

const StatsCard = observer(({ label, value, icon, color }: StatsCardProps) => {
  const colorMap = {
    purple: {
      border: 'rgba(139, 92, 246, 0.3)',
      iconBg: '#F3E8FF',
      iconColor: '#8B5CF6',
    },
    yellow: {
      border: 'rgba(245, 158, 11, 0.3)',
      iconBg: '#FEF3C7',
      iconColor: '#F59E0B',
    },
    green: {
      border: 'rgba(16, 185, 129, 0.3)',
      iconBg: '#D1FAE5',
      iconColor: '#10B981',
    },
    blue: {
      border: 'rgba(59, 130, 246, 0.3)',
      iconBg: '#DBEAFE',
      iconColor: '#3B82F6',
    },
  };

  const colors = colorMap[color];

  return (
    <Paper
      sx={{
        backgroundColor: '#FFFFFF',
        border: `1.5px solid ${colors.border}`,
        borderRadius: '16px',
        padding: 3,
        height: '100%',
        boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.04), 0px 1px 3px rgba(0, 0, 0, 0.06)',
      }}
    >
      <Stack direction="row-reverse" spacing={3} sx={{ alignItems: 'center' }}>
        {/* Icon Side (Right in RTL) */}
        <Box
          sx={{
            width: 52,
            height: 52,
            backgroundColor: colors.iconBg,
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {React.cloneElement(icon as React.ReactElement, {
            sx: { fontSize: '1.5rem', color: colors.iconColor },
          })}
        </Box>
        
        {/* Text Side (Left/Center in RTL) */}
        <Stack spacing={0.5} sx={{ minWidth: 0 }}>
          <Typography
            variant="body2"
            sx={{
              color: '#6B7280',
              fontSize: '0.85rem',
              fontWeight: 400,
            }}
          >
            {label}
          </Typography>
          
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: '#000000',
              fontSize: '1.5rem',
              lineHeight: 1.2,
            }}
          >
            {value}
          </Typography>
        </Stack>
      </Stack>
    </Paper>
  );
});

interface StatsCardsProps {
  completedBooks: number;
  remainingSections: number;
  readSections: number;
  activeSections: number;
}

export const StatsCards = observer(({
  completedBooks,
  remainingSections,
  readSections,
  activeSections,
}: StatsCardsProps) => {
  return (
    <Grid container spacing={2} sx={{ width: '100%' }}>
      <Grid item xs={12} md={3}>
        <StatsCard
          label="ספרים שהושלמו"
          value={completedBooks.toString()}
          icon={<EmojiEventsOutlined />}
          color="purple"
        />
      </Grid>
      
      <Grid item xs={12} md={3}>
        <StatsCard
          label="נשארו להגרלה"
          value={remainingSections.toString()}
          icon={<Shuffle />}
          color="yellow"
        />
      </Grid>
      
      <Grid item xs={12} md={3}>
        <StatsCard
          label="פרקים שנקראו"
          value={`${readSections} מתוך 150`}
          icon={<CheckCircleOutlined />}
          color="green"
        />
      </Grid>
      
      <Grid item xs={12} md={3}>
        <StatsCard
          label="פרקים בקריאה"
          value={activeSections.toString()}
          icon={<MenuBookOutlined />}
          color="blue"
        />
      </Grid>
    </Grid>
  );
});