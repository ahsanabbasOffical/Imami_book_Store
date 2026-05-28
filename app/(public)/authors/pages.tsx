// app/(public)/authors/page.tsx
'use client';

import { Container, Typography, Grid, Card, CardContent, Avatar, Box } from '@mui/material';
import MainLayout from '@/components/layout/MainLayout';

const mockAuthors = [
  { id: '1', name: 'Matt Haig', isVerified: true, books: 12, avatar: '' },
  { id: '2', name: 'James Clear', isVerified: true, books: 8, avatar: '' },
];

export default function AuthorsPage() {
  return (
    <MainLayout>
      <Container maxWidth="xl">
        <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
          Featured Authors
        </Typography>
        <Grid container spacing={3}>
          {mockAuthors.map((author) => (
            <Grid item xs={12} sm={6} md={4} key={author.id}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: 'primary.main' }}>
                    {author.name[0]}
                  </Avatar>
                  <Typography variant="h6">{author.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {author.books} books published
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </MainLayout>
  );
}