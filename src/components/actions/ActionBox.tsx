import React, { useState } from 'react';
import { observer } from 'mobx-react-lite';
import {
  Box,
  Stack,
  Button,
  Chip,
  Typography,
  Collapse,
  Paper,
  Fade,
  List as MUIList,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import {
  Shuffle,
  List,
  AutoAwesome,
  ExpandLess,
  ExpandMore,
  Recycling,
} from '@mui/icons-material';
import { appStore } from '../../stores/AppStore';

const ActionBox = observer(() => {
  const [isDropUpOpen, setIsDropUpOpen] = useState(false);
  const [isFieldFocused, setIsFieldFocused] = useState(false);
  const [showSelectionField, setShowSelectionField] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [showRandomizedPerek, setShowRandomizedPerek] = useState(false);
  const itemsPerView = 8; // Number of items visible at once

  const handleRandomChapter = () => {
    const randomChapter = appStore.getRandomChapter();
    if (randomChapter) {
      console.log('Random chapter selected:', randomChapter);
      setIsDropUpOpen(false);
      setShowSelectionField(false);
      setIsFieldFocused(false);
      setShowRandomizedPerek(true);
      // Here you can add navigation or other actions
    }
  };

  const handleSelectSpecific = () => {
    setShowSelectionField(!showSelectionField);
    if (showSelectionField) {
      setIsDropUpOpen(false);
      setIsFieldFocused(false);
    }
  };

  const handleFieldClick = () => {
    setIsDropUpOpen(!isDropUpOpen);
    setIsFieldFocused(!isDropUpOpen);
  };

  const handleChapterSelect = (chapter: typeof appStore.chapters[0]) => {
    appStore.selectChapter(chapter);
    setIsDropUpOpen(false);
    setShowSelectionField(false);
    setIsFieldFocused(false);
    console.log('Chapter selected:', chapter);
  };

  const handleScrollUp = () => {
    setScrollPosition(Math.max(0, scrollPosition - 1));
  };

  const handleScrollDown = () => {
    const maxScroll = Math.max(0, appStore.availableChapters.length - itemsPerView);
    setScrollPosition(Math.min(maxScroll, scrollPosition + 1));
  };

  const visibleChapters = appStore.availableChapters.slice(
    scrollPosition,
    scrollPosition + itemsPerView
  );

  const handleAddToReading = () => {
    if (appStore.selectedChapter) {
      appStore.addToBeingRead(appStore.selectedChapter);
      setShowRandomizedPerek(false);
    }
  };

  const handleRandomizeAnother = () => {
    handleRandomChapter();
  };

  return (
    <>
      <Box sx={{ 
        position: 'relative',
        width: '100%',
        maxWidth: '930px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        {/* Main Action Box */}
        <Box
          sx={{
            background: 'linear-gradient(135deg, #FFFFFF 0%, #F8F9FA 100%)',
            borderRadius: '12px',
            padding: 0,
            width: '100%',
            maxWidth: '930px',
            boxShadow: '0 2px 8px rgba(253, 180, 98, 0.25)',
            border: '1px solid rgba(229, 231, 235, 0.8)',
          }}
        >
        <Stack spacing={3} sx={{ alignItems: 'center', py: 4 }}>
          {/* Show original content when not showing randomized perek */}
          {!showRandomizedPerek && (
            <>
              {/* Top Label */}
              <Chip
                icon={<AutoAwesome sx={{ color: '#FDB462 !important' }} />}
                label="הגרלת פרקים"
                sx={{
                  backgroundColor: '#FEF9F5',
                  color: '#D97706',
                  border: '1px solid #FDB462',
                  fontWeight: 600,
                  '& .MuiChip-icon': {
                    color: '#FDB462',
                  },
                }}
              />

              {/* Subtitle */}
              <Typography 
                variant="body1"
                sx={{
                  fontFamily: 'system-ui',
                  color: '#000000',
                  fontWeight: 'normal',
                  textAlign: 'center',
                  maxWidth: '400px',
                  lineHeight: 1.4,
                }}
              >
                לחצו להגרלת פרק תהילים אקראי או בחרו פרק מסוים
              </Typography>

              {/* Buttons Row */}
              <Stack direction="row-reverse" spacing={2}>
            {/* Primary Button - Random Chapter */}
            <Button
              variant="contained"
              startIcon={<Shuffle />}
              onClick={handleRandomChapter}
              disabled={appStore.availableChapters.length === 0}
              sx={{
                backgroundColor: '#FDB462',
                color: 'white',
                borderRadius: '8px',
                padding: '8px 20px',
                fontWeight: 600,
                fontSize: '16px',
                textTransform: 'none',
                minHeight: '40px',
                '&:hover': {
                  backgroundColor: '#F59E0B',
                },
                '&:disabled': {
                  backgroundColor: '#FECACA',
                  color: '#9CA3AF',
                },
              }}
            >
              הגרילו פרק
            </Button>

            {/* Secondary Button - Select Specific */}
            <Button
              variant="outlined"
              startIcon={<List />}
              endIcon={showSelectionField ? <ExpandLess /> : <ExpandMore />}
              onClick={handleSelectSpecific}
              disabled={appStore.availableChapters.length === 0}
              sx={{
                backgroundColor: 'white',
                borderColor: '#3B82F6',
                color: '#3B82F6',
                borderRadius: '8px',
                padding: '8px 20px',
                fontWeight: 600,
                fontSize: '16px',
                textTransform: 'none',
                borderWidth: '2px',
                minHeight: '40px',
                '&:hover': {
                  borderColor: '#2563EB',
                  backgroundColor: '#EFF6FF',
                  borderWidth: '2px',
                },
                '&:disabled': {
                  borderColor: '#D1D5DB',
                  color: '#9CA3AF',
                  backgroundColor: 'white',
                },
              }}
            >
              בחרו פרק מהרשימה
            </Button>
          </Stack>
            </>
          )}

          {/* Randomized Perek Display */}
          {showRandomizedPerek && appStore.selectedChapter && (
            <Stack spacing={2} sx={{ width: '100%', alignItems: 'center' }}>
              <Typography
                variant="h6"
                sx={{
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#000000',
                }}
              >
                הפרק שהוגרל:
              </Typography>

              <Box
                sx={{
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #FDB462',
                  borderRadius: '12px',
                  padding: '16px',
                  width: '100%',
                  maxWidth: '300px',
                  textAlign: 'center',
                  boxShadow: '0 2px 8px rgba(253, 180, 98, 0.2)',
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontSize: '28px',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #FB923C 0%, #D97706 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {appStore.selectedChapter.name}
                </Typography>
              </Box>

              <Stack direction="row-reverse" spacing={2} sx={{ width: '100%', justifyContent: 'center', maxWidth: '400px' }}>
                <Button
                  variant="contained"
                  onClick={handleAddToReading}
                  sx={{
                    background: 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)',
                    color: 'white',
                    borderRadius: '8px',
                    padding: '10px 24px',
                    fontWeight: 600,
                    fontSize: '14px',
                    textTransform: 'none',
                    flex: 1,
                    border: 'none',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #16A34A 0%, #22C55E 100%)',
                    },
                  }}
                >
                  אני לוקח את הפרק
                </Button>

                <Button
                  variant="outlined"
                  startIcon={<Recycling />}
                  onClick={handleRandomizeAnother}
                  sx={{
                    backgroundColor: 'white',
                    borderColor: '#9CA3AF',
                    color: '#6B7280',
                    borderRadius: '8px',
                    padding: '10px 24px',
                    fontWeight: 600,
                    fontSize: '14px',
                    textTransform: 'none',
                    borderWidth: '2px',
                    flex: 1,
                    '&:hover': {
                      borderColor: '#9CA3AF',
                      backgroundColor: '#F3F4F6',
                      borderWidth: '2px',
                    },
                  }}
                >
                  הגרילו פרק אחר
                </Button>
              </Stack>
            </Stack>
          )}

          {/* New Selection Field - positioned right after the buttons */}
          {showSelectionField && (
            <Box sx={{ width: '100%', maxWidth: '400px', position: 'relative' }}>
              <Button
                variant="outlined"
                endIcon={<ExpandLess sx={{ transform: isDropUpOpen ? 'rotate(90deg)' : 'rotate(-90deg)' }} />}
                onClick={handleFieldClick}
                sx={{
                  width: '100%',
                  backgroundColor: 'white',
                  borderColor: isFieldFocused ? '#000000' : '#3B82F6',
                  color: '#3B82F6',
                  borderRadius: '8px',
                  padding: '8px 20px',
                  fontWeight: 600,
                  fontSize: '16px',
                  textTransform: 'none',
                  borderWidth: '2px',
                  minHeight: '40px',
                  boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)',
                  '&:hover': {
                    borderColor: isFieldFocused ? '#000000' : '#2563EB',
                    backgroundColor: 'white',
                    borderWidth: '2px',
                    boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.2)',
                  },
                }}
              >
                בחרו פרק מרשימה
              </Button>

              {/* Drop-up Panel with custom scroll */}
              <Collapse in={isDropUpOpen} timeout={300}>
                <Fade in={isDropUpOpen}>
                  <Paper
                    elevation={8}
                    sx={{
                      position: 'absolute',
                      bottom: '100%',
                      left: 0,
                      right: 0,
                      backgroundColor: '#FFFFFF',
                      borderRadius: '12px',
                      marginBottom: 1,
                      zIndex: 1000,
                      boxShadow: '0 4px 12px rgba(128, 128, 128, 0.15)',
                    }}
                  >
                    {appStore.availableChapters.length === 0 ? (
                      <Box sx={{ textAlign: 'center', py: 4 }}>
                        <Typography variant="h6" color="text.secondary">
                          כל הפרקים הושלמו! 🎉
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                          מעולה! סיימתם את כל פרקי התהילים
                        </Typography>
                      </Box>
                    ) : (
                      <>
                        {/* Scroll Up Button */}
                        {scrollPosition > 0 && (
                          <Button
                            onClick={handleScrollUp}
                            sx={{
                              width: '100%',
                              minHeight: '32px',
                              borderRadius: 0,
                              backgroundColor: '#F8F9FA',
                              color: '#3B82F6',
                              '&:hover': {
                                backgroundColor: '#EFF6FF',
                              },
                            }}
                          >
                            <ExpandLess sx={{ transform: 'rotate(180deg)' }} />
                          </Button>
                        )}
                        
                        {/* List Items */}
                        <MUIList sx={{ py: 0, maxHeight: `${itemsPerView * 40}px`, overflow: 'hidden' }}>
                          {visibleChapters.map((chapter) => (
                            <ListItem key={chapter.id} disablePadding>
                              <ListItemButton
                                onClick={() => handleChapterSelect(chapter)}
                                sx={{
                                  py: 1,
                                  px: 2,
                                  minHeight: '40px',
                                  '&:hover': {
                                    backgroundColor: '#EFF6FF',
                                  },
                                  borderRadius: '4px',
                                  mx: 1,
                                }}
                              >
                                <ListItemText
                                  primary={chapter.name}
                                  sx={{
                                    textAlign: 'right',
                                    '& .MuiListItemText-primary': {
                                      fontSize: '16px',
                                      fontWeight: 500,
                                      color: '#374151',
                                    },
                                  }}
                                />
                              </ListItemButton>
                            </ListItem>
                          ))}
                        </MUIList>
                        
                        {/* Scroll Down Button */}
                        {scrollPosition + itemsPerView < appStore.availableChapters.length && (
                          <Button
                            onClick={handleScrollDown}
                            sx={{
                              width: '100%',
                              minHeight: '32px',
                              borderRadius: 0,
                              backgroundColor: '#F8F9FA',
                              color: '#3B82F6',
                              '&:hover': {
                                backgroundColor: '#EFF6FF',
                              },
                            }}
                          >
                            <ExpandLess />
                          </Button>
                        )}
                      </>
                    )}
                  </Paper>
                </Fade>
              </Collapse>
            </Box>
          )}
        </Stack>
      </Box>
      </Box>
    </>
  );
});

export { ActionBox };