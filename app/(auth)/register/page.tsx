// app/(auth)/register/page.tsx
'use client';

import { Container, Box, Typography, Paper, TextField, Button, Alert, MenuItem, Grid, Card, CardContent, useMediaQuery, useTheme } from '@mui/material';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { UserRole } from '@/lib/types/user';
import {
  Person as PersonIcon,
  Business as PublisherIcon,
  ShoppingCart as BuyerIcon,
} from '@mui/icons-material';

const userTypes = [
  {
    role: 'AUTHOR' as UserRole,
    title: 'Author',
    description: 'Publish your books, earn royalties, get verified badge',
    icon: <PersonIcon sx={{ fontSize: 40 }} />,
    features: ['Upload eBooks', 'Get audiobook generation', 'Earn up to 70% royalties', 'Verification badge'],
  },
  {
    role: 'PUBLISHER' as UserRole,
    title: 'Publisher',
    description: 'Manage multiple authors, track sales, scale your publishing house',
    icon: <PublisherIcon sx={{ fontSize: 40 }} />,
    features: ['Manage author roster', 'Bulk uploads', 'Advanced analytics', 'Priority support'],
  },
  {
    role: 'BUYER' as UserRole,
    title: 'Buyer / Reader',
    description: 'Buy and read books instantly, no downloads required',
    icon: <BuyerIcon sx={{ fontSize: 40 }} />,
    features: ['Built-in reader', 'Audiobooks available', 'Bookmark & highlight', 'Read on any device'],
  },
];

export default function RegisterPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('BUYER');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          password: password,
          role: selectedRole,
        }),
      });

      if (response.ok) {
        router.push('/login?registered=true');
      } else {
        const data = await response.json();
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: { xs: 2, sm: 4 }, mb: { xs: 4, sm: 8 }, px: { xs: 1, sm: 0 } }}>
        <Paper sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
          <Typography variant={isMobile ? 'h5' : 'h4'} align="center" gutterBottom>
            Create Your Account
          </Typography>
          <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 4 }}>
            Choose how you want to use Imama Bookstore
          </Typography>

          {/* User Type Selection */}
          <Box sx={{ mb: 4 }}>
            <Grid container spacing={{ xs: 2, sm: 3 }}>
              {userTypes.map((type) => (
                <Grid size={{ xs: 12, md: 4 }} key={type.role}>
                  <Card
                    sx={{
                      cursor: 'pointer',
                      border: selectedRole === type.role ? 2 : 1,
                      borderColor: selectedRole === type.role ? 'primary.main' : 'divider',
                      bgcolor: selectedRole === type.role ? 'action.hover' : 'background.paper',
                      transition: 'all 0.2s',
                      '&:hover': { transform: 'translateY(-4px)', boxShadow: 3 },
                    }}
                    onClick={() => setSelectedRole(type.role)}
                  >
                    <CardContent sx={{ textAlign: 'center', p: { xs: 2, sm: 3 } }}>
                      <Box sx={{ color: selectedRole === type.role ? 'primary.main' : 'text.secondary', mb: 2 }}>
                        {type.icon}
                      </Box>
                      <Typography variant="h6" gutterBottom>
                        {type.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {type.description}
                      </Typography>
                      <Box sx={{ textAlign: 'left' }}>
                        {type.features.map((feature, i) => (
                          <Typography key={i} variant="caption" display="block" color="text.secondary" sx={{ py: 0.5 }}>
                            • {feature}
                          </Typography>
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  required
                  size={isMobile ? 'small' : 'medium'}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  required
                  size={isMobile ? 'small' : 'medium'}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Password"
                  name="password"
                  type="password"
                  required
                  size={isMobile ? 'small' : 'medium'}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Confirm Password"
                  name="confirmPassword"
                  type="password"
                  required
                  size={isMobile ? 'small' : 'medium'}
                />
              </Grid>
            </Grid>

            <Button
              fullWidth
              type="submit"
              variant="contained"
              size={isMobile ? 'medium' : 'large'}
              disabled={loading}
              sx={{ mt: 3 }}
            >
              {loading ? 'Creating account...' : `Sign Up as ${userTypes.find(t => t.role === selectedRole)?.title}`}
            </Button>
          </form>

          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <Link href="/login" style={{ color: '#7C3AED', textDecoration: 'none' }}>
                Sign In
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
