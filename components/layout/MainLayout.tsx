// components/layout/MainLayout.tsx
'use client';

import { Box } from '@mui/material';
import Header from './Header';
import Footer from './Footer';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <Box component="main" sx={{ flex: 1, py: 4 }}>
        {children}
      </Box>
      <Footer />
    </Box>
  );
}