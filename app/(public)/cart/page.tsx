// app/(public)/cart/page.tsx
'use client';

import { Container, Typography, Box, Paper, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton } from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';
import MainLayout from '@/components/layout/MainLayout';
import { useCartStore } from '@/lib/store/cartStore';

export default function CartPage() {
  const { items, removeItem, getTotalPrice } = useCartStore();

  return (
    <MainLayout>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
          Shopping Cart
        </Typography>

        {items.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="body1" color="text.secondary">
              Your cart is empty
            </Typography>
            <Button component="a" href="/books" variant="contained" sx={{ mt: 2 }}>
              Browse Books
            </Button>
          </Paper>
        ) : (
          <>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Book</TableCell>
                    <TableCell>Format</TableCell>
                    <TableCell>Price</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={`${item.id}-${item.format}`}>
                      <TableCell>{item.title}</TableCell>
                      <TableCell>{item.format}</TableCell>
                      <TableCell>${item.price}</TableCell>
                      <TableCell>
                        <IconButton onClick={() => removeItem(item.id, item.format)} color="error">
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
              <Paper sx={{ p: 3, minWidth: 300 }}>
                <Typography variant="h6" gutterBottom>Order Summary</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography>Subtotal:</Typography>
                  <Typography>${getTotalPrice().toFixed(2)}</Typography>
                </Box>
                <Button variant="contained" fullWidth size="large">
                  Proceed to Checkout
                </Button>
              </Paper>
            </Box>
          </>
        )}
      </Container>
    </MainLayout>
  );
}