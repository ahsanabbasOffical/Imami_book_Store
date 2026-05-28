// app/(public)/books/[slug]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Button,
  Chip,
  Box,
  Paper,
  LinearProgress,
  IconButton,
  Divider,
  Rating,
  Tabs,
  Tab,
  Avatar,
  Stack,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  ShoppingCart as CartIcon,
  Headphones as HeadphonesIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
  BookmarkBorder as BookmarkIcon,
  Verified as VerifiedIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  LibraryBooks as LibraryIcon,
  Star as StarIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Language as LanguageIcon,
  Twitter as TwitterIcon,
  Instagram as InstagramIcon,
  Facebook as FacebookIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import AudioPlayer from 'react-audio-player';
import MainLayout from '@/components/layout/MainLayout';
import { useCartStore } from '@/lib/store/cartStore';

// Types
interface Book {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  ebookUrl?: string;
  audiobookUrl?: string;
  price: number;
  pages?: number;
  language: string;
  genre: string;
  tags: string[];
  ttsStatus: 'NOT_STARTED' | 'QUEUED' | 'GENERATING' | 'COMPLETED' | 'FAILED';
  ttsProgress: number;
  authorId: string;
  author: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    isVerified: boolean;
    bio?: string;
    website?: string;
    socialLinks?: {
      twitter?: string;
      instagram?: string;
      facebook?: string;
    };
    totalBooks: number;
  };
  publisherId?: string;
  publisher?: {
    id: string;
    name: string;
    logo?: string;
  };
  status: 'DRAFT' | 'PUBLISHED';
  publishedAt?: string;
  salesCount: number;
  rating: number;
  reviews: Array<{
    id: string;
    userId: string;
    userName: string;
    userAvatar?: string;
    rating: number;
    comment: string;
    createdAt: string;
  }>;
  isInWishlist?: boolean;
  createdAt: string;
  updatedAt: string;
}

// Mock data - Replace with actual API call
const fetchBookBySlug = async (slug: string): Promise<Book> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    id: '1',
    title: 'The Midnight Library',
    slug: 'the-midnight-library',
    description: `Between life and death there is a library. When Nora Seed finds herself in the Midnight Library, she has a chance to make things right. Up until now, her life has been full of misery and regret. She feels she has let everyone down, including herself. But things are about to change.

The books in the Midnight Library enable Nora to live as if she had done things differently. With the help of an old friend, she can now undo every decision she regrets as she tries to work out her perfect life. But things aren't always what she imagined they'd be, and soon her choices place the library and herself in extreme danger.

Before time runs out, she must answer the ultimate question: what is the best way to live?`,
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f',
    ebookUrl: '/downloads/midnight-library.epub',
    audiobookUrl: undefined,
    price: 24.99,
    pages: 304,
    language: 'English',
    genre: 'Fiction',
    tags: ['Fiction', 'Fantasy', 'Contemporary', 'Bestseller'],
    ttsStatus: 'NOT_STARTED',
    ttsProgress: 0,
    authorId: 'author1',
    author: {
      id: 'author1',
      name: 'Matt Haig',
      email: 'matt@example.com',
      avatar: '',
      isVerified: true,
      bio: 'Matt Haig is the author of several bestselling books including The Midnight Library, Reasons to Stay Alive, and Notes on a Nervous Planet.',
      website: 'https://matthaig.com',
      socialLinks: {
        twitter: '@matthaig1',
        instagram: '@matthaig',
      },
      totalBooks: 12,
    },
    status: 'PUBLISHED',
    publishedAt: '2020-08-13T00:00:00Z',
    salesCount: 1243,
    rating: 4.8,
    reviews: [
      {
        id: 'rev1',
        userId: 'user1',
        userName: 'John Doe',
        userAvatar: '',
        rating: 5,
        comment: 'Absolutely loved this book! A must-read for everyone.',
        createdAt: '2024-01-15T10:00:00Z',
      },
      {
        id: 'rev2',
        userId: 'user2',
        userName: 'Jane Smith',
        userAvatar: '',
        rating: 4,
        comment: 'Beautifully written and thought-provoking.',
        createdAt: '2024-01-20T14:30:00Z',
      },
    ],
    isInWishlist: false,
    createdAt: '2020-08-01T00:00:00Z',
    updatedAt: '2024-11-01T00:00:00Z',
  };
};

// Tab Panel Component
interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export default function BookDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const { addItem } = useCartStore();
  
  const slug = params.slug as string;
  
  const [tabValue, setTabValue] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [generatingAudio, setGeneratingAudio] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState<number | null>(5);
  const [reviewComment, setReviewComment] = useState('');
  const [selectedFormat, setSelectedFormat] = useState<'EBOOK' | 'AUDIOBOOK'>('EBOOK');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  // Fetch book data
  const { data: book, isLoading, error } = useQuery({
    queryKey: ['book', slug],
    queryFn: () => fetchBookBySlug(slug),
    enabled: !!slug,
  });

  // Add to wishlist mutation
  const wishlistMutation = useMutation({
    mutationFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return !isInWishlist;
    },
    onSuccess: (newState) => {
      setIsInWishlist(newState);
      setSnackbar({
        open: true,
        message: newState ? 'Added to wishlist' : 'Removed from wishlist',
        severity: 'success',
      });
    },
  });

  // Generate audiobook mutation
  const generateAudiobookMutation = useMutation({
    mutationFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 5000));
      return { success: true };
    },
    onSuccess: () => {
      setGeneratingAudio(false);
      setOpenDialog(false);
      setSnackbar({
        open: true,
        message: 'Audiobook generated successfully!',
        severity: 'success',
      });
      queryClient.invalidateQueries({ queryKey: ['book', slug] });
    },
    onError: () => {
      setGeneratingAudio(false);
      setSnackbar({
        open: true,
        message: 'Failed to generate audiobook. Please try again.',
        severity: 'error',
      });
    },
  });

  // Submit review mutation
  const reviewMutation = useMutation({
    mutationFn: async (data: { rating: number; comment: string }) => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return data;
    },
    onSuccess: () => {
      setReviewDialogOpen(false);
      setReviewRating(5);
      setReviewComment('');
      setSnackbar({
        open: true,
        message: 'Review submitted successfully!',
        severity: 'success',
      });
      queryClient.invalidateQueries({ queryKey: ['book', slug] });
    },
  });

  const handleGenerateAudiobook = async () => {
    if (!session) {
      router.push('/login');
      return;
    }
    
    setGeneratingAudio(true);
    setOpenDialog(true);
    
    // Simulate progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
    
    await generateAudiobookMutation.mutateAsync();
    clearInterval(interval);
    setProgress(100);
  };

  const handleAddToCart = () => {
    if (book) {
      addItem(book, selectedFormat);
      setSnackbar({
        open: true,
        message: `${selectedFormat === 'EBOOK' ? 'eBook' : 'Audiobook'} added to cart!`,
        severity: 'success',
      });
    }
  };

  const handleAddToWishlist = () => {
    if (!session) {
      router.push('/login');
      return;
    }
    wishlistMutation.mutate();
  };

  const handleSubmitReview = () => {
    if (!session) {
      router.push('/login');
      return;
    }
    
    if (!reviewRating) {
      setSnackbar({
        open: true,
        message: 'Please select a rating',
        severity: 'error',
      });
      return;
    }
    
    reviewMutation.mutate({ rating: reviewRating, comment: reviewComment });
  };

  if (isLoading) {
    return (
      <MainLayout>
        <Container maxWidth="xl">
          <Box sx={{ py: 8 }}>
            <LinearProgress />
            <Typography sx={{ mt: 2, textAlign: 'center' }}>Loading book details...</Typography>
          </Box>
        </Container>
      </MainLayout>
    );
  }

  if (error || !book) {
    return (
      <MainLayout>
        <Container maxWidth="xl">
          <Box sx={{ py: 8, textAlign: 'center' }}>
            <Typography variant="h5" color="error" gutterBottom>
              Book Not Found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              The book you're looking for doesn't exist or has been removed.
            </Typography>
            <Button
              variant="contained"
              sx={{ mt: 3 }}
              onClick={() => router.push('/books')}
            >
              Browse Books
            </Button>
          </Box>
        </Container>
      </MainLayout>
    );
  }

  const hasAudiobook = !!book.audiobookUrl;
  const isGenerating = book.ttsStatus === 'GENERATING' || generatingAudio;

  return (
    <MainLayout>
      <Container maxWidth="xl">
        <Box sx={{ py: 4 }}>
          {/* Book Header */}
          <Grid container spacing={4}>
            {/* Book Cover */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  position: 'sticky',
                  top: 100,
                }}
              >
                <Image
                  src={book.coverImage}
                  alt={book.title}
                  width={400}
                  height={500}
                  style={{ width: '100%', height: 'auto', borderRadius: 8 }}
                  priority
                />
              </Paper>
            </Grid>

            {/* Book Details */}
            <Grid item xs={12} md={8}>
              <Box>
                {/* Verified Badge */}
                {book.author.isVerified && (
                  <Chip
                    icon={<VerifiedIcon />}
                    label="Verified Author"
                    size="small"
                    color="primary"
                    sx={{ mb: 2 }}
                  />
                )}

                {/* Title */}
                <Typography variant="h3" gutterBottom fontWeight="bold">
                  {book.title}
                </Typography>

                {/* Author */}
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  by {book.author.name}
                </Typography>

                {/* Rating */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Rating value={book.rating} precision={0.1} readOnly />
                  <Typography variant="body2" color="text.secondary">
                    ({book.reviews.length} reviews)
                  </Typography>
                </Box>

                {/* Price */}
                <Typography variant="h4" color="primary.main" gutterBottom>
                  ${book.price}
                </Typography>

                {/* Format Selection */}
                <FormControl fullWidth sx={{ mb: 2, maxWidth: 300 }}>
                  <InputLabel>Select Format</InputLabel>
                  <Select
                    value={selectedFormat}
                    label="Select Format"
                    onChange={(e) => setSelectedFormat(e.target.value as 'EBOOK' | 'AUDIOBOOK')}
                  >
                    <MenuItem value="EBOOK">
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LibraryIcon fontSize="small" />
                        eBook (PDF/EPUB)
                      </Box>
                    </MenuItem>
                    <MenuItem value="AUDIOBOOK" disabled={!hasAudiobook && !isGenerating}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <HeadphonesIcon fontSize="small" />
                        Audiobook {!hasAudiobook && !isGenerating && '(Coming Soon)'}
                      </Box>
                    </MenuItem>
                  </Select>
                </FormControl>

                {/* Action Buttons */}
                <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<CartIcon />}
                    onClick={handleAddToCart}
                    sx={{ flex: 1 }}
                  >
                    Add to Cart
                  </Button>
                  
                  {selectedFormat === 'AUDIOBOOK' && !hasAudiobook && !isGenerating && (
                    <Button
                      variant="outlined"
                      size="large"
                      startIcon={<HeadphonesIcon />}
                      onClick={handleGenerateAudiobook}
                      sx={{ flex: 1 }}
                    >
                      Generate Audiobook
                    </Button>
                  )}
                  
                  <IconButton
                    onClick={handleAddToWishlist}
                    color={isInWishlist ? 'primary' : 'default'}
                    sx={{ border: '1px solid', borderColor: 'divider' }}
                  >
                    {isInWishlist ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </IconButton>
                  
                  <IconButton sx={{ border: '1px solid', borderColor: 'divider' }}>
                    <ShareIcon />
                  </IconButton>
                </Stack>

                {/* Genre Tags */}
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
                  {book.tags.map((tag) => (
                    <Chip key={tag} label={tag} size="small" variant="outlined" />
                  ))}
                </Box>

                {/* Book Info */}
                <Stack direction="row" spacing={3} sx={{ mb: 3 }}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Pages
                    </Typography>
                    <Typography variant="body2" fontWeight="bold">
                      {book.pages}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Language
                    </Typography>
                    <Typography variant="body2" fontWeight="bold">
                      {book.language}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Published
                    </Typography>
                    <Typography variant="body2" fontWeight="bold">
                      {new Date(book.publishedAt!).toLocaleDateString()}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Sales
                    </Typography>
                    <Typography variant="body2" fontWeight="bold">
                      {book.salesCount.toLocaleString()}+
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </Grid>
          </Grid>

          {/* Tabs Section */}
          <Box sx={{ width: '100%', mt: 6 }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
                <Tab label="Description" />
                <Tab label="About the Author" />
                <Tab label={`Reviews (${book.reviews.length})`} />
              </Tabs>
            </Box>

            {/* Description Tab */}
            <TabPanel value={tabValue} index={0}>
              <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
                {book.description}
              </Typography>
            </TabPanel>

            {/* Author Tab */}
            <TabPanel value={tabValue} index={1}>
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Avatar
                  src={book.author.avatar}
                  sx={{ width: 120, height: 120 }}
                >
                  {book.author.name[0]}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h5" gutterBottom>
                    {book.author.name}
                  </Typography>
                  {book.author.isVerified && (
                    <Chip icon={<VerifiedIcon />} label="Verified Author" size="small" color="primary" sx={{ mb: 2 }} />
                  )}
                  <Typography variant="body1" paragraph>
                    {book.author.bio}
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    {book.author.website && (
                      <Button
                        size="small"
                        startIcon={<LanguageIcon />}
                        href={book.author.website}
                        target="_blank"
                      >
                        Website
                      </Button>
                    )}
                    {book.author.socialLinks?.twitter && (
                      <IconButton href={`https://twitter.com/${book.author.socialLinks.twitter}`} target="_blank">
                        <TwitterIcon />
                      </IconButton>
                    )}
                    {book.author.socialLinks?.instagram && (
                      <IconButton href={`https://instagram.com/${book.author.socialLinks.instagram}`} target="_blank">
                        <InstagramIcon />
                      </IconButton>
                    )}
                  </Stack>
                </Box>
              </Box>
            </TabPanel>

            {/* Reviews Tab */}
            <TabPanel value={tabValue} index={2}>
              <Box sx={{ mb: 4 }}>
                <Button
                  variant="contained"
                  onClick={() => setReviewDialogOpen(true)}
                  disabled={!session}
                >
                  Write a Review
                </Button>
                {!session && (
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 2 }}>
                    Please login to write a review
                  </Typography>
                )}
              </Box>

              <Stack spacing={3}>
                {book.reviews.map((review) => (
                  <Paper key={review.id} sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Avatar src={review.userAvatar}>
                        {review.userName[0]}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2">{review.userName}</Typography>
                        <Rating value={review.rating} size="small" readOnly />
                      </Box>
                      <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                        {new Date(review.createdAt).toLocaleDateString()}
                      </Typography>
                    </Box>
                    <Typography variant="body2">{review.comment}</Typography>
                  </Paper>
                ))}
              </Stack>
            </TabPanel>
          </Box>
        </Box>
      </Container>

      {/* Audiobook Generation Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Generating Audiobook</Typography>
            <IconButton onClick={() => setOpenDialog(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ textAlign: 'center', py: 3 }}>
            <HeadphonesIcon sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
            <Typography variant="body1" gutterBottom>
              Our AI is converting "{book.title}" into a professional audiobook...
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              This may take a few minutes depending on the book length.
            </Typography>
            <Box sx={{ width: '100%' }}>
              <LinearProgress variant="determinate" value={progress} />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                {progress}% complete
              </Typography>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>

      {/* Review Dialog */}
      <Dialog open={reviewDialogOpen} onClose={() => setReviewDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Write a Review</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box>
              <Typography variant="subtitle2" gutterBottom>
                Your Rating
              </Typography>
              <Rating
                value={reviewRating}
                onChange={(e, v) => setReviewRating(v)}
                size="large"
              />
            </Box>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Your Review"
              placeholder="Share your thoughts about this book..."
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReviewDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmitReview} variant="contained">
            Submit Review
          </Button>
        </DialogActions>
      </Dialog>

      {/* Audio Player (if audiobook exists) */}
      {hasAudiobook && (
        <Paper
          sx={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            p: 2,
            zIndex: 1000,
            boxShadow: 3,
            borderRadius: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </IconButton>
            <Box>
              <Typography variant="body2" fontWeight="bold">
                Preview Audiobook
              </Typography>
              <AudioPlayer
                src={book.audiobookUrl}
                controls
                style={{ width: 250 }}
                listenInterval={1000}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
            </Box>
          </Box>
        </Paper>
      )}

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </MainLayout>
  );
}