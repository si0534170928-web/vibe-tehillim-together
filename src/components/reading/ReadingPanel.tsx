import { observer } from 'mobx-react-lite';
import {
  Box,
  Stack,
  Typography,
  Chip,
  Paper,
  IconButton,
} from '@mui/material';
import {
  Visibility,
  CheckCircle,
  MenuBook,
} from '@mui/icons-material';
import { appStore } from '../../stores/AppStore';

export const ReadingPanel = observer(() => {
  const handleViewChapter = (chapterId: number) => {
    appStore.setViewingChapter(chapterId);
  };

  const handleCompleteChapter = (chapterId: number) => {
    appStore.removeFromBeingRead(chapterId);
    appStore.markChapterAsRead(chapterId);
  };

  const viewingChapter = appStore.getViewingChapter();

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: '930px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 4,
        paddingX: { xs: 2, sm: 3, md: 4 },
      }}
    >
      {/* Right Side - Reading List */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          order: 2,
        }}
      >
        {appStore.beingReadChapters.length > 0 && (
          <>
            {/* Title with Count */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                direction: 'ltr',
              }}
            >
              <MenuBook
                sx={{
                  fontSize: '20px',
                  color: '#3B82F6',
                }}
              />
              <Typography
                variant="h6"
                sx={{
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#1F2937',
                }}
              >
                פרקים בקריאה
              </Typography>
              <Chip
                label={appStore.beingReadChapters.length}
                sx={{
                  backgroundColor: '#DBEAFE',
                  color: '#0369A1',
                  fontWeight: 600,
                  height: '28px',
                  minWidth: '28px',
                  borderRadius: '50%',
                  fontSize: '14px',
                }}
              />
            </Box>

            {/* Chapter Rectangles */}
            <Stack spacing={2}>
              {appStore.beingReadChapters.map((chapter) => (
                <Paper
                  key={chapter.id}
                  sx={{
                    backgroundColor: '#F0F9FF',
                    border: '2px solid #7DD3FC',
                    borderRadius: '0.75rem',
                    padding: '1rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    },
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: '16px',
                      fontWeight: 600,
                      color: '#1F2937',
                    }}
                  >
                    {chapter.name}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={1}
                  >
                    <IconButton
                      size="small"
                      onClick={() => handleViewChapter(chapter.id)}
                      sx={{
                        backgroundColor: viewingChapter?.id === chapter.id ? '#DBEAFE' : 'transparent',
                        color: '#0369A1',
                        '&:hover': {
                          backgroundColor: '#DBEAFE',
                        },
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                      title="צפה בפרק"
                    >
                      <Visibility sx={{ fontSize: '20px' }} />
                    </IconButton>

                    <IconButton
                      size="small"
                      onClick={() => handleCompleteChapter(chapter.id)}
                      sx={{
                        color: '#10B981',
                        '&:hover': {
                          backgroundColor: '#D1FAE5',
                        },
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                      title="סיימתי"
                    >
                      <CheckCircle sx={{ fontSize: '20px' }} />
                    </IconButton>
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </>
        )}
      </Box>

      {/* Left Side - Perek Display */}
      {viewingChapter && (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            order: 1,
          }}
        >
          <Paper
            sx={{
              backgroundColor: '#FEE2E2',
              border: '2px solid #FECACA',
              borderRadius: '0.75rem',
              padding: '1rem',
              maxHeight: '500px',
              overflow: 'auto',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              textAlign: 'right',
              direction: 'rtl',
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word',
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: '14px',
                lineHeight: 1.6,
                color: '#5F2120',
                fontFamily: 'system-ui, -apple-system, sans-serif',
              }}
            >
              {viewingChapter.text}
            </Typography>
          </Paper>
        </Box>
      )}
    </Box>
  );
});
