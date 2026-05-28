// app/(public)/page.tsx
'use client';

import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Grid, 
  Card, 
  CardContent, 
  Chip, 
  Stack, 
  TextField, 
  InputAdornment,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { 
  Search as SearchIcon, 
  Verified as VerifiedIcon, 
  Headphones as HeadphonesIcon, 
  AutoAwesome as AutoAwesomeIcon, 
  TrendingUp as TrendingIcon, 
  Star as StarIcon, 
  School as SchoolIcon, 
  Speed as SpeedIcon, 
  Security as SecurityIcon 
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import BookCard from '@/components/books/BookCard';

const featuredBooks = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    authorVerified: true,
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f',
    price: 2499, // PKR
    rating: 4.8,
    reviews: 1243,
    genre: 'Fiction',
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: 'James Clear',
    authorVerified: true,
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c',
    price: 1999, // PKR
    rating: 4.9,
    reviews: 8456,
    genre: 'Self-Help',
  },
  {
    id: '3',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    authorVerified: true,
    coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765',
    price: 2799, // PKR
    rating: 4.7,
    reviews: 2341,
    genre: 'Sci-Fi',
  },
  {
    id: '4',
    title: 'The Seven Husbands',
    author: 'Taylor Jenkins Reid',
    authorVerified: false,
    coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e',
    price: 1699, // PKR
    rating: 4.6,
    reviews: 5678,
    genre: 'Historical Fiction',
  },
  {
    id: '5',
    title: 'The Seven Husbands',
    author: 'Taylor Jenkins Reid',
    authorVerified: false,
    coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e',
    price: 1699, // PKR
    rating: 4.6,
    reviews: 5678,
    genre: 'Historical Fiction',
  },
];

const features = [
  { icon: <VerifiedIcon sx={{ fontSize: 40 }} />, title: 'Verified Authors', description: 'Only genuine, well-known authors with verification badges' },
  { icon: <HeadphonesIcon sx={{ fontSize: 40 }} />, title: 'AI Audiobooks', description: 'Professional text-to-speech audiobooks generated instantly' },
  { icon: <SpeedIcon sx={{ fontSize: 40 }} />, title: 'Instant Delivery', description: 'Get your books immediately after purchase' }
];

export default function HomePage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  return (
    <MainLayout>
      <Container maxWidth="xl" sx={{ px: { xs: 1, sm: 2, md: 3 }, pb: { xs: 7, sm: 8, md: 4 } }}>
        {/* Hero Section - Mobile Optimized */}
        <Box sx={{ 
          textAlign: 'center', 
          py: { xs: 3, sm: 4, md: 8 },
          px: { xs: 1, sm: 2 },
        }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Typography 
              variant="h1" 
              gutterBottom
              sx={{ 
                fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3.5rem' },
                mb: { xs: 2, sm: 3 },
              }}
            >
              Discover Your Next
              <br />
              Great Read
            </Typography>
            <Typography 
              variant="h5" 
              color="text.secondary" 
              sx={{ 
                mb: { xs: 3, sm: 4 }, 
                fontSize: { xs: '1rem', sm: '1.25rem', md: '1.5rem' },
                px: { xs: 2, sm: 0 },
              }}
            >
              Get eBooks and AI-generated audiobooks from verified authors
            </Typography>
            
            {/* Search Bar - Full width on mobile */}
            <Box sx={{ 
              maxWidth: { xs: '100%', sm: 500, md: 600 }, 
              mx: 'auto', 
              mb: { xs: 3, sm: 4 },
              px: { xs: 2, sm: 0 },
            }}>
              <TextField
                fullWidth
                placeholder="Search by title, author, or genre..."
                variant="outlined"
                size={isMobile ? 'small' : 'medium'}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                  sx: { bgcolor: 'background.paper', borderRadius: '50px' },
                }}
              />
            </Box>
            
            {/* Trust Badges - Wrap on mobile */}
            <Stack 
              direction={{ xs: 'column', sm: 'row' }} 
              spacing={{ xs: 1, sm: 2 }} 
              justifyContent="center" 
              alignItems="center"
            >
              <Chip icon={<VerifiedIcon />} label="500+ Verified Authors" />
              <Chip icon={<HeadphonesIcon />} label="10,000+ Audiobooks" />
              <Chip icon={<TrendingIcon />} label="50,000+ Happy Readers" />
            </Stack>
          </motion.div>
        </Box>

        {/* Features Section */}
        <Box sx={{ mt: { xs: 6, sm: 8, md: 10 }, mb: { xs: 6, sm: 8 } }}>
          <Typography 
            variant={isMobile ? 'h5' : 'h4'} 
            align="center" 
            gutterBottom
          >
            Why Choose Imama Bookstore?
          </Typography>
          <Typography 
            variant="body1" 
            align="center" 
            color="text.secondary" 
            sx={{ mb: { xs: 4, sm: 6 }, px: { xs: 2, sm: 0 } }}
          >
            The premier marketplace for quality books and audiobooks
          </Typography>

          <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card sx={{ textAlign: 'center', p: { xs: 2, sm: 3 }, height: '100%' }}>
                    <Box sx={{ color: 'primary.main', mb: 2 }}>{feature.icon}</Box>
                    <Typography variant="h6" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Featured Books Section */}
        <Box sx={{ mb: { xs: 6, sm: 8 } }}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            mb: { xs: 2, sm: 3 },
            px: { xs: 1, sm: 0 }
          }}>
            <Typography variant={isMobile ? 'h5' : 'h4'}>
              Featured Books
            </Typography>
            <Button 
              component={Link} 
              href="/books" 
              color="primary" 
              size={isMobile ? 'small' : 'medium'}
            >
              View All →
            </Button>
          </Box>

          <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }}>
            {featuredBooks.map((book, index) => (
              <Grid item xs={6} sm={4} md={3} key={book.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <BookCard book={book as any} compact={isMobile} />
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* CTA Section for Authors */}
        <Box sx={{ 
          bgcolor: 'primary.main', 
          borderRadius: { xs: 2, sm: 3, md: 4 }, 
          p: { xs: 3, sm: 4, md: 6 }, 
          textAlign: 'center', 
          color: 'white', 
          mb: { xs: 4, sm: 6 },
          mx: { xs: 1, sm: 0 },
        }}>
          <Typography variant={isMobile ? 'h5' : 'h4'} gutterBottom>
            Are You an Author or Publisher?
          </Typography>
          <Typography variant="body1" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', px: 2 }}>
            Join our platform and reach thousands of readers worldwide. Get verified, earn royalties, and let our AI turn your books into audiobooks.
          </Typography>
          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={2} 
            justifyContent="center"
          >
            <Button 
              variant="contained" 
              size={isMobile ? 'medium' : 'large'}
              sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }} 
              component={Link} 
              href="/register?role=author"
            >
              Become an Author
            </Button>
            <Button 
              variant="outlined" 
              size={isMobile ? 'medium' : 'large'}
              sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }} 
              component={Link} 
              href="/register?role=publisher"
            >
              Publisher Registration
            </Button>
          </Stack>
        </Box>
      </Container>
    </MainLayout>
  );
}