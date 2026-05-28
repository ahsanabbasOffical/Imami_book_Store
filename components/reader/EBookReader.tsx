// components/reader/EBookReader.tsx (Mobile Optimized)
'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Box,
  Paper,
  IconButton,
  Typography,
  Slider,
  Button,
  Dialog,
  AppBar,
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip,
  useMediaQuery,
  useTheme,
  BottomNavigation,
  BottomNavigationAction,
  SwipeableDrawer,
  Fab,
} from '@mui/material';
import {
  Close as CloseIcon,
  NavigateBefore as PrevIcon,
  NavigateNext as NextIcon,
  MenuBook as TableOfContentsIcon,
  Settings as SettingsIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  TextIncrease as IncreaseFontIcon,
  TextDecrease as DecreaseFontIcon,
  Bookmark as BookmarkIcon,
  BookmarkBorder as BookmarkBorderIcon,
} from '@mui/icons-material';

interface EBookReaderProps {
  bookId: string;
  title: string;
  author: string;
  content: string;
  chapters: Array<{ id: string; title: string; pageStart: number }>;
  onClose: () => void;
}

export default function EBookReader({
  bookId,
  title,
  author,
  content,
  chapters,
  onClose,
}: EBookReaderProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(100); // Calculate from content
  const [fontSize, setFontSize] = useState(isMobile ? 16 : 18);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showTOC, setShowTOC] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  
  const contentRef = useRef<HTMLDivElement>(null);
  
  // Touch swipe handling for mobile
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };
  
  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  
  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 50) {
      // Swipe left - next page
      handleNextPage();
    }
    if (touchStart - touchEnd < -50) {
      // Swipe right - previous page
      handlePrevPage();
    }
  };
  
  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      if (contentRef.current) contentRef.current.scrollTo(0, 0);
    }
  };
  
  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
      if (contentRef.current) contentRef.current.scrollTo(0, 0);
    }
  };
  
  const toggleBookmark = () => {
    if (bookmarks.includes(currentPage)) {
      setBookmarks(bookmarks.filter(p => p !== currentPage));
    } else {
      setBookmarks([...bookmarks, currentPage]);
    }
    localStorage.setItem(`reader_bookmarks_${bookId}`, JSON.stringify(
      bookmarks.includes(currentPage) 
        ? bookmarks.filter(p => p !== currentPage)
        : [...bookmarks, currentPage]
    ));
  };
  
  const increaseFont = () => {
    setFontSize(Math.min(fontSize + 2, isMobile ? 28 : 32));
    localStorage.setItem(`reader_fontsize_${bookId}`, fontSize.toString());
  };
  
  const decreaseFont = () => {
    setFontSize(Math.max(fontSize - 2, isMobile ? 12 : 14));
    localStorage.setItem(`reader_fontsize_${bookId}`, fontSize.toString());
  };
  
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    localStorage.setItem(`reader_theme_${bookId}`, (!isDarkMode).toString());
  };
  
  return (
    <Dialog
      open={true}
      fullScreen
      onClose={onClose}
      PaperProps={{
        sx: {
          bgcolor: isDarkMode ? '#1a1a1a' : '#f5f5f0',
          color: isDarkMode ? '#e0e0e0' : '#333',
          margin: 0,
        },
      }}
    >
      {/* Mobile Header */}
      <AppBar 
        position="sticky" 
        color="default" 
        elevation={1}
        sx={{ 
          bgcolor: isDarkMode ? '#2a2a2a' : '#fff',
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 48, sm: 56 } }}>
          <IconButton edge="start" onClick={onClose} size={isMobile ? 'small' : 'medium'}>
            <CloseIcon />
          </IconButton>
          
          <Box sx={{ flex: 1, ml: 1, overflow: 'hidden' }}>
            <Typography 
              variant={isMobile ? 'body2' : 'subtitle1'} 
              noWrap
              sx={{ fontWeight: 500 }}
            >
              {title}
            </Typography>
            {!isMobile && (
              <Typography variant="caption" color="text.secondary" noWrap>
                by {author}
              </Typography>
            )}
          </Box>
          
          <IconButton onClick={() => setShowTOC(true)} size={isMobile ? 'small' : 'medium'}>
            <TableOfContentsIcon />
          </IconButton>
          
          <IconButton onClick={toggleBookmark} size={isMobile ? 'small' : 'medium'}>
            {bookmarks.includes(currentPage) ? <BookmarkIcon color="primary" /> : <BookmarkBorderIcon />}
          </IconButton>
          
          <IconButton onClick={() => setShowSettings(true)} size={isMobile ? 'small' : 'medium'}>
            <SettingsIcon />
          </IconButton>
        </Toolbar>
      </AppBar>
      
      {/* Reading Content with Touch Swipe */}
      <Box
        ref={contentRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        sx={{
          flex: 1,
          overflowY: 'auto',
          p: { xs: 2, sm: 3, md: 6 },
          fontSize: fontSize,
          lineHeight: { xs: 1.6, sm: 1.8 },
          fontFamily: 'Georgia, "Times New Roman", serif',
          WebkitOverflowScrolling: 'touch',
          '& p': { mb: 2 },
          '& h1, & h2, & h3': { mb: 2, mt: 3 },
        }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
      
      {/* Mobile Bottom Navigation for Reading */}
      {isMobile && (
        <Paper 
          sx={{ 
            position: 'sticky', 
            bottom: 0, 
            left: 0, 
            right: 0,
            borderRadius: 0,
            bgcolor: isDarkMode ? '#2a2a2a' : '#fff',
          }} 
          elevation={3}
        >
          <BottomNavigation
            showLabels
            value={false}
            sx={{ height: 48 }}
          >
            <BottomNavigationAction 
              label="Prev" 
              icon={<PrevIcon />} 
              onClick={handlePrevPage}
              disabled={currentPage === 0}
            />
            <BottomNavigationAction 
              label={`${currentPage + 1}/${totalPages}`}
              icon={<Typography variant="caption">{`${Math.round(((currentPage + 1) / totalPages) * 100)}%`}</Typography>}
              disabled
            />
            <BottomNavigationAction 
              label="Next" 
              icon={<NextIcon />} 
              onClick={handleNextPage}
              disabled={currentPage === totalPages - 1}
            />
          </BottomNavigation>
        </Paper>
      )}
      
      {/* Desktop Navigation */}
      {!isMobile && (
        <Paper
          elevation={3}
          sx={{
            position: 'sticky',
            bottom: 0,
            p: 2,
            bgcolor: isDarkMode ? '#2a2a2a' : '#fff',
            borderTop: 1,
            borderColor: 'divider',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton onClick={handlePrevPage} disabled={currentPage === 0}>
              <PrevIcon />
            </IconButton>
            
            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" align="center" display="block">
                Page {currentPage + 1} of {totalPages}
              </Typography>
              <Slider
                value={currentPage + 1}
                min={1}
                max={totalPages}
                onChange={(_, v) => setCurrentPage((v as number) - 1)}
                size="small"
              />
            </Box>
            
            <IconButton onClick={handleNextPage} disabled={currentPage === totalPages - 1}>
              <NextIcon />
            </IconButton>
          </Box>
        </Paper>
      )}
      
      {/* Table of Contents Drawer (Swipeable for mobile) */}
      <SwipeableDrawer
        anchor="left"
        open={showTOC}
        onClose={() => setShowTOC(false)}
        onOpen={() => setShowTOC(true)}
      >
        <Box sx={{ width: isMobile ? '80vw' : 320, p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Contents
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <List sx={{ maxHeight: '80vh', overflow: 'auto' }}>
            {chapters.map((chapter, index) => (
              <ListItem
                key={chapter.id}
                component="button"
                onClick={() => {
                  setCurrentPage(chapter.pageStart);
                  setShowTOC(false);
                }}
                selected={currentPage >= chapter.pageStart}
              >
                <ListItemText
                  primary={chapter.title}
                  secondary={`Page ${chapter.pageStart + 1}`}
                  primaryTypographyProps={{ fontSize: isMobile ? '0.875rem' : '1rem' }}
                />
              </ListItem>
            ))}
          </List>
          <Divider sx={{ my: 2 }} />
          <Typography variant="subtitle2" gutterBottom>
            Bookmarks ({bookmarks.length})
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {bookmarks.map(page => (
              <Chip
                key={page}
                label={`Page ${page + 1}`}
                size="small"
                onClick={() => {
                  setCurrentPage(page);
                  setShowTOC(false);
                }}
                sx={{ cursor: 'pointer' }}
              />
            ))}
          </Box>
        </Box>
      </SwipeableDrawer>
      
      {/* Settings Drawer (Bottom for mobile) */}
      <Drawer
        anchor={isMobile ? 'bottom' : 'right'}
        open={showSettings}
        onClose={() => setShowSettings(false)}
      >
        <Box sx={{ 
          width: isMobile ? 'auto' : 320, 
          p: 3, 
          pb: isMobile ? 4 : 3,
          maxHeight: isMobile ? '70vh' : '100vh',
        }}>
          <Typography variant="h6" gutterBottom>
            Reading Settings
          </Typography>
          
          <Box sx={{ mb: 3 }}>
            <Typography gutterBottom>Font Size</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton onClick={decreaseFont} size="small">
                <DecreaseFontIcon />
              </IconButton>
              <Slider
                value={fontSize}
                onChange={(_, v) => setFontSize(v as number)}
                min={isMobile ? 12 : 14}
                max={isMobile ? 28 : 32}
                step={1}
                sx={{ flex: 1 }}
              />
              <IconButton onClick={increaseFont} size="small">
                <IncreaseFontIcon />
              </IconButton>
            </Box>
          </Box>
          
          <Box sx={{ mb: 3 }}>
            <Typography gutterBottom>Theme</Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant={!isDarkMode ? 'contained' : 'outlined'}
                startIcon={<LightModeIcon />}
                onClick={() => setIsDarkMode(false)}
                size={isMobile ? 'small' : 'medium'}
                fullWidth={isMobile}
              >
                Light
              </Button>
              <Button
                variant={isDarkMode ? 'contained' : 'outlined'}
                startIcon={<DarkModeIcon />}
                onClick={() => setIsDarkMode(true)}
                size={isMobile ? 'small' : 'medium'}
                fullWidth={isMobile}
              >
                Dark
              </Button>
            </Box>
          </Box>
          
          <Button
            fullWidth
            variant="outlined"
            onClick={() => setShowSettings(false)}
            size={isMobile ? 'small' : 'medium'}
          >
            Close
          </Button>
        </Box>
      </Drawer>
    </Dialog>
  );
}