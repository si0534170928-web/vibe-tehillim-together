import { ThemeProvider, CssBaseline, StyledEngineProvider } from '@mui/material';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { prefixer } from 'stylis';
import rtlPlugin from 'stylis-plugin-rtl';  
import { vibeTheme } from './theme/theme';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { StatsCards } from './components/stats/StatsCards';
import { ActionBox } from './components/actions/ActionBox';
import { ReadingPanel } from './components/reading/ReadingPanel';
import { ReadingPlaceholder } from './components/reading/ReadingPlaceholder';
import { Box } from '@mui/material';
import { observer } from 'mobx-react-lite';
import { appStore } from './stores/AppStore';

const cacheRtl = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

const App = observer(() => {
  const { stats } = appStore;

  return (
    <CacheProvider value={cacheRtl}>
      <StyledEngineProvider injectFirst>
        <ThemeProvider theme={vibeTheme}>
          <CssBaseline />
          <Box sx={{ 
            minHeight: '100vh', 
            width: '100%',
            backgroundColor: '#FFFDF9',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',            paddingTop: '100px',          }}>
            <Header />
            
            <Box sx={{ 
              width: '100%', 
              paddingTop: 3,
              paddingBottom: 4,
              flex: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
              paddingX: 0,
              position: 'relative',
              zIndex: 5,
              minHeight: 'calc(100vh - 80px)',
            }}>
              <Box sx={{ 
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 0,
                width: '100%',
                maxWidth: '100%',
                paddingX: { xs: 2, sm: 3, md: 4 },
              }}>
                <Box sx={{ 
                  width: '100%', 
                  maxWidth: '930px',
                  zIndex: 10,
                  backgroundColor: 'transparent',
                  paddingY: 2,
                  paddingBottom: 2,
                }}
                >
                  <StatsCards
                    completedBooks={0}
                    remainingSections={stats.remainingChapters}
                    readSections={stats.readChapters}
                    activeSections={appStore.beingReadChapters.length}
                  />
                </Box>
                
                <Box sx={{ 
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'center',
                  marginTop: '30px',
                  zIndex: 15,
                }}>
                  <ActionBox />
                </Box>

                <Box sx={{ marginTop: '60px', width: '100%' }}>
                  {appStore.beingReadChapters.length > 0 ? <ReadingPanel /> : <ReadingPlaceholder />}
                </Box>
              </Box>
            </Box>
            
            <Footer />
          </Box>
        </ThemeProvider>
      </StyledEngineProvider>
    </CacheProvider>
  );
});

export default App;
