// components/layout/Footer.tsx
'use client';

import { Box, Container, Grid, Typography, Link, Stack, IconButton } from '@mui/material';
import {
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  Instagram as InstagramIcon,
  LinkedIn as LinkedInIcon,
} from '@mui/icons-material';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        px: 2,
        mt: 'auto',
        backgroundColor: 'background.paper',
        borderTop: 1,
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Imama Bookstore
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Discover your next great read with our collection of eBooks and AI-generated
              audiobooks from verified authors.
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
              <IconButton size="small" color="primary">
                <FacebookIcon />
              </IconButton>
              <IconButton size="small" color="primary">
                <TwitterIcon />
              </IconButton>
              <IconButton size="small" color="primary">
                <InstagramIcon />
              </IconButton>
              <IconButton size="small" color="primary">
                <LinkedInIcon />
              </IconButton>
            </Stack>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle2" gutterBottom fontWeight="bold">
              Explore
            </Typography>
            <Stack spacing={1}>
              <Link href="/books" color="text.secondary" underline="hover">
                Books
              </Link>
              <Link href="/audiobooks" color="text.secondary" underline="hover">
                Audiobooks
              </Link>
              <Link href="/authors" color="text.secondary" underline="hover">
                Authors
              </Link>
            </Stack>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle2" gutterBottom fontWeight="bold">
              For Authors
            </Typography>
            <Stack spacing={1}>
              <Link href="/register?role=author" color="text.secondary" underline="hover">
                Become an Author
              </Link>
              <Link href="/author/guidelines" color="text.secondary" underline="hover">
                Guidelines
              </Link>
              <Link href="/author/royalties" color="text.secondary" underline="hover">
                Royalties
              </Link>
            </Stack>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle2" gutterBottom fontWeight="bold">
              Support
            </Typography>
            <Stack spacing={1}>
              <Link href="/help" color="text.secondary" underline="hover">
                Help Center
              </Link>
              <Link href="/contact" color="text.secondary" underline="hover">
                Contact Us
              </Link>
              <Link href="/faq" color="text.secondary" underline="hover">
                FAQ
              </Link>
            </Stack>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle2" gutterBottom fontWeight="bold">
              Legal
            </Typography>
            <Stack spacing={1}>
              <Link href="/privacy" color="text.secondary" underline="hover">
                Privacy Policy
              </Link>
              <Link href="/terms" color="text.secondary" underline="hover">
                Terms of Service
              </Link>
              <Link href="/copyright" color="text.secondary" underline="hover">
                Copyright
              </Link>
            </Stack>
          </Grid>
        </Grid>
        <Box sx={{ mt: 4, pt: 4, borderTop: 1, borderColor: 'divider', textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Imama Bookstore. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}