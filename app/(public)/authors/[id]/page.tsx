// app/(public)/authors/[id]/page.tsx
'use client';

import { Container, Typography, Box, Avatar, Grid, Chip } from '@mui/material';
import { Verified as VerifiedIcon } from '@mui/icons-material';
import { useParams } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import BookCard from '@/components/books/BookCard';

export default function AuthorDetailPage() {
  const params = useParams();
  const authorId = params.id;

  return (
    <MainLayout>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Avatar sx={{ width: 120, height: 120, mx: 'auto', mb: 2, bgcolor: 'primary.main', fontSize: 48 }}>
            M
          </Avatar>
          <Typography variant="h3" gutterBottom>
            Matt Haig
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 2 }}>
            <Chip icon={<VerifiedIcon />} label="Verified Author" color="primary" size="small" />
          </Box>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
            Award-winning author of multiple bestselling books including The Midnight Library.
          </Typography>
        </Box>

        <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
          Books by this author
        </Typography>
        <Grid container spacing={3}>
          {/* Book cards will go here */}
        </Grid>
      </Container>
    </MainLayout>
  );
}