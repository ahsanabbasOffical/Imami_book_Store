// components/books/BookGrid.tsx
'use client';

import { Grid, useMediaQuery, useTheme, Box, Typography, Skeleton } from '@mui/material';
import BookCard from './BookCard';
import { Book } from '@/lib/types/book';

interface BookGridProps {
  books: Book[];
  loading?: boolean;
  title?: string;
}

export default function BookGrid({ books, loading = false, title }: BookGridProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  
  // Responsive grid columns
  const getColumns = () => {
    if (isMobile) return 2;
    if (isTablet) return 3;
    return 4;
  };
  
  if (loading) {
    return (
      <Box>
        {title && (
          <Typography variant="h5" gutterBottom sx={{ mb: 2, px: { xs: 1, sm: 0 } }}>
            {title}
          </Typography>
        )}
        <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
          {[...Array(8)].map((_, i) => (
            <Grid item xs={6} sm={4} md={3} key={i}>
              <Skeleton variant="rectangular" height={isMobile ? 200 : 280} sx={{ borderRadius: 2 }} />
              <Skeleton variant="text" sx={{ mt: 1 }} />
              <Skeleton variant="text" width="60%" />
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }
  
  if (books.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="body1" color="text.secondary">
          No books found
        </Typography>
      </Box>
    );
  }
  
  return (
    <Box>
      {title && (
        <Typography 
          variant="h5" 
          gutterBottom 
          sx={{ 
            mb: 2, 
            px: { xs: 1, sm: 0 },
            fontSize: { xs: '1.25rem', sm: '1.5rem' },
          }}
        >
          {title}
        </Typography>
      )}
      <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
        {books.map((book) => (
          <Grid item xs={6} sm={4} md={3} key={book.id}>
            <BookCard book={book} compact={isMobile} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}