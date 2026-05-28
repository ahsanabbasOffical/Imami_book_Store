// app/(dashboard)/author/earnings/page.tsx
'use client';

import { Container, Typography, Box, Paper, Grid } from '@mui/material';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AuthorEarningsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Earnings & Royalties
        </Typography>
        
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Total Earnings</Typography>
              <Typography variant="h2" color="primary.main">$0.00</Typography>
              <Typography variant="body2" color="text.secondary">All time</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>This Month</Typography>
              <Typography variant="h2" color="primary.main">$0.00</Typography>
              <Typography variant="body2" color="text.secondary">Pending payout</Typography>
            </Paper>
          </Grid>
        </Grid>

        <Paper sx={{ mt: 3, p: 3 }}>
          <Typography variant="body1" color="text.secondary" align="center">
            No transactions yet
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
}