// app/(public)/search/page.tsx
'use client';

import { Container, Typography, Box, TextField, InputAdornment, Grid } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import { useSearchParams } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import BookCard from '@/components/books/BookCard';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  return (
    <MainLayout>
      <Container maxWidth="xl">
        <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
          Search Results
        </Typography>
        
        <Box sx={{ mb: 4 }}>
          <TextField
            fullWidth
            placeholder="Search for books, authors, or genres..."
            defaultValue={query}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {query && (
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Showing results for: "{query}"
          </Typography>
        )}

        <Grid container spacing={3}>
          {/* Search results will go here */}
        </Grid>
      </Container>
    </MainLayout>
  );
}