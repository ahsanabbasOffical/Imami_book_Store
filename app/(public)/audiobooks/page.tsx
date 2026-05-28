// app/(public)/audiobooks/page.tsx
'use client';

import { Container, Typography, Grid } from '@mui/material';
import MainLayout from '@/components/layout/MainLayout';
import BookCard from '@/components/books/BookCard';

export default function AudiobooksPage() {
  return (
    <MainLayout>
      <Container maxWidth="xl">
        <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
          Audiobooks
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Listen to our collection of AI-generated audiobooks
        </Typography>
        <Grid container spacing={3}>
          {/* Audiobook list will go here */}
        </Grid>
      </Container>
    </MainLayout>
  );
}