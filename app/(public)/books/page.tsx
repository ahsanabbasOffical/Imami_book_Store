// app/(public)/books/page.tsx
'use client';

import { Container, Typography, Grid, Box } from '@mui/material';
import MainLayout from '@/components/layout/MainLayout';
import BookCard from '@/components/books/BookCard';

const mockBooks = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: { name: 'Matt Haig', isVerified: true },
    coverImage: 'https://via.placeholder.com/300x400',
    price: 24.99,
    rating: 4.8,
    reviews: 1243,
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: { name: 'James Clear', isVerified: true },
    coverImage: 'https://via.placeholder.com/300x400',
    price: 19.99,
    rating: 4.9,
    reviews: 8456,
  },
];

export default function BooksPage() {
  return (
    <MainLayout>
      <Container maxWidth="xl">
        <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
          All Books
        </Typography>
        <Grid container spacing={3}>
          {mockBooks.map((book) => (
            <Grid item xs={12} sm={6} md={3} key={book.id}>
              <BookCard book={book as any} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </MainLayout>
  );
}