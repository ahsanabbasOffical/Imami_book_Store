// components/books/PurchaseModal.tsx
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Divider,
  RadioGroup,
  FormControlLabel,
  Radio,
  Alert,
  CircularProgress,
} from '@mui/material';
import { formatPKR } from '@/lib/types/formatters';

interface PurchaseModalProps {
  open: boolean;
  bookTitle: string;
  bookPrice: number;
  onClose: () => void;
  onPurchase: (paymentMethod: string) => void;
}

export default function PurchaseModal({
  open,
  bookTitle,
  bookPrice,
  onClose,
  onPurchase,
}: PurchaseModalProps) {
  const [paymentMethod, setPaymentMethod] = useState('easypaisa');
  const [loading, setLoading] = useState(false);
  
  const handlePurchase = async () => {
    setLoading(true);
    await onPurchase(paymentMethod);
    setLoading(false);
  };
  
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        Purchase Book
      </DialogTitle>
      <DialogContent>
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" gutterBottom>
            {bookTitle}
          </Typography>
          <Typography variant="h5" color="primary" gutterBottom>
            {formatPKR(bookPrice)}
          </Typography>
        </Box>
        
        <Divider sx={{ my: 2 }} />
        
        <Typography variant="subtitle2" gutterBottom>
          Select Payment Method
        </Typography>
        
        <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
          <FormControlLabel 
            value="easypaisa" 
            control={<Radio />} 
            label="EasyPaisa - Quick Pay" 
          />
          <FormControlLabel 
            value="jazzcash" 
            control={<Radio />} 
            label="JazzCash - Mobile Account" 
          />
          <FormControlLabel 
            value="bank" 
            control={<Radio />} 
            label="Bank Transfer (UBL/HBL/Allied)" 
          />
          <FormControlLabel 
            value="card" 
            control={<Radio />} 
            label="Credit/Debit Card" 
          />
        </RadioGroup>
        
        <Alert severity="info" sx={{ mt: 2 }}>
          <Typography variant="caption">
            You will be able to read this book instantly after payment. No downloads required.
            All payments are secure and processed through Pakistani payment gateways.
          </Typography>
        </Alert>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button 
          onClick={handlePurchase} 
          variant="contained" 
          disabled={loading}
          startIcon={loading && <CircularProgress size={20} />}
        >
          {loading ? 'Processing...' : `Pay ${formatPKR(bookPrice)}`}
        </Button>
      </DialogActions>
    </Dialog>
  );
}