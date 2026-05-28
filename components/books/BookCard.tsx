// components/books/BookCard.tsx (Mobile Optimized)
'use client';

import { useState } from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  Rating,
  Button,
  IconButton,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Verified as VerifiedIcon,
  MenuBook as ReadIcon,
  ShoppingCart as CartIcon,
} from '@mui/icons-material';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Book } from '@/lib/types/book';
import { formatPKR } from '@/lib/types/formatters';
import PurchaseModal from './PurchaseModal';
import EBookReader from '@/components/reader/EBookReader';

interface BookCardProps {
  book: Book;
  compact?: boolean;
}

export default function BookCard({ book, compact = false }: BookCardProps) {
  const { data: session } = useSession();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [purchaseOpen, setPurchaseOpen] = useState(false);
  const [readerOpen, setReaderOpen] = useState(false);
  
  const isInLibrary = book.isInLibrary || false;
  const isBuyer = session?.user?.role === 'BUYER';
  
  const handlePurchase = async (paymentMethod: string) => {
    console.log('Purchasing with:', paymentMethod);
    setPurchaseOpen(false);
    setReaderOpen(true);
  };
  
  const handleRead = () => {
    setReaderOpen(true);
  };
  
  const cardHeight = compact ? (isMobile ? 240 : 280) : (isMobile ? 280 : 320);
  
  return (
    <>
      <Card sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        transition: 'transform 0.2s',
        '&:active': {
          transform: 'scale(0.98)',
        },
      }}>
        <CardMedia
          component="img"
          height={cardHeight}
          image={book.coverImage}
          alt={book.title}
          sx={{ 
            objectFit: 'cover', 
            cursor: 'pointer',
            aspectRatio: '2/3',
          }}
          onClick={() => window.location.href = `/books/${book.slug}`}
        />
        <CardContent sx={{ flexGrow: 1, p: { xs: 1, sm: 2 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
            {book.author?.isVerified && (
              <VerifiedIcon sx={{ fontSize: { xs: 12, sm: 16 }, color: 'primary.main' }} />
            )}
            <Typography variant="caption" color="text.secondary" noWrap>
              {book.author?.name}
            </Typography>
          </Box>
          <Typography 
            variant={compact ? 'body2' : 'subtitle1'} 
            gutterBottom 
            noWrap
            sx={{ fontWeight: 500 }}
          >
            {book.title}
          </Typography>
          {!compact && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
              <Rating value={book.rating} precision={0.5} size="small" readOnly />
              <Typography variant="caption" color="text.secondary">
                ({book.reviews?.length || 0})
              </Typography>
            </Box>
          )}
          <Typography variant="body2" color="primary.main" fontWeight="bold" gutterBottom>
            {formatPKR(book.price)}
          </Typography>
          
          {isInLibrary ? (
            <Button
              variant="contained"
              fullWidth
              size={isMobile ? 'small' : 'medium'}
              startIcon={<ReadIcon />}
              onClick={handleRead}
              sx={{ py: { xs: 0.5, sm: 1 } }}
            >
              Read Now
            </Button>
          ) : (
            <Button
              variant="contained"
              fullWidth
              size={isMobile ? 'small' : 'medium'}
              startIcon={<CartIcon />}
              onClick={() => setPurchaseOpen(true)}
              disabled={!isBuyer}
              sx={{ py: { xs: 0.5, sm: 1 } }}
            >
              {!isBuyer ? 'Login' : 'Buy'}
            </Button>
          )}
        </CardContent>
      </Card>
      
      <PurchaseModal
        open={purchaseOpen}
        bookTitle={book.title}
        bookPrice={book.price}
        onClose={() => setPurchaseOpen(false)}
        onPurchase={handlePurchase}
      />
      
      {readerOpen && (
        <EBookReader
          bookId={book.id}
          title={book.title}
          author={book.author.name}
          content={book.content || '<p>Book content would load here...</p>'}
          chapters={[
            { id: '1', title: 'Chapter 1', pageStart: 0 },
            { id: '2', title: 'Chapter 2', pageStart: 50 },
          ]}
          onClose={() => setReaderOpen(false)}
        />
      )}
    </>
  );
}