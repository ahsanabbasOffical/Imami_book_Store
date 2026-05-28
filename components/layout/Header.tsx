// components/layout/Header.tsx (Mobile Optimized)
'use client';

import { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Avatar,
  Box,
  Container,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  useMediaQuery,
  useTheme,
  SwipeableDrawer,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Book as BookIcon,
  Headphones as HeadphonesIcon,
  Person as PersonIcon,
  ShoppingCart as CartIcon,
  Dashboard as DashboardIcon,
  Verified as VerifiedIcon,
  Login as LoginIcon,
  AppRegistration as RegisterIcon,
  Close as CloseIcon,
  Home as HomeIcon,
  Search as SearchIcon,
  AccountCircle as AccountIcon,
} from '@mui/icons-material';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useCartStore } from '@/lib/store/cartStore';
import SearchBar from '@/components/ui/SearchBar';
import { usePathname, useRouter } from 'next/navigation';

export default function Header() {
  const { data: session } = useSession();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const pathname = usePathname();
  const router = useRouter();
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [bottomNavValue, setBottomNavValue] = useState(0);
  const cartItems = useCartStore((state) => state.items);

  const menuItems = [
    { label: 'Browse Books', icon: <BookIcon />, href: '/books' },
    { label: 'Audiobooks', icon: <HeadphonesIcon />, href: '/audiobooks' },
    { label: 'Authors', icon: <PersonIcon />, href: '/authors' },
  ];

  const bottomNavItems = [
    { label: 'Home', icon: <HomeIcon />, href: '/' },
    { label: 'Books', icon: <BookIcon />, href: '/books' },
    { label: 'Search', icon: <SearchIcon />, href: '/search' },
    { label: 'Cart', icon: <CartIcon />, href: '/cart' },
    { label: 'Account', icon: <AccountIcon />, href: session ? '/dashboard' : '/login' },
  ];

  useEffect(() => {
    const currentIndex = bottomNavItems.findIndex(item => pathname === item.href);
    if (currentIndex !== -1) setBottomNavValue(currentIndex);
  }, [pathname]);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const mobileMenu = (
    <SwipeableDrawer
      anchor="left"
      open={mobileOpen}
      onClose={() => setMobileOpen(false)}
      onOpen={() => setMobileOpen(true)}
      swipeAreaWidth={0}
    >
      <Box sx={{ width: isSmallMobile ? '85vw' : 280, p: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" fontWeight="bold">
            Menu
          </Typography>
          <IconButton onClick={() => setMobileOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <List>
          {menuItems.map((item) => (
            <ListItem
              key={item.label}
              component={Link}
              href={item.href}
              onClick={() => setMobileOpen(false)}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
          {session && (
            <>
              <Divider />
              <ListItem
                component={Link}
                href={session.user?.role === 'AUTHOR' ? '/author' : session.user?.role === 'PUBLISHER' ? '/publisher' : session.user?.role === 'BUYER' ? '/library' : '/admin'}
                onClick={() => setMobileOpen(false)}
              >
                <ListItemIcon><DashboardIcon /></ListItemIcon>
                <ListItemText primary="Dashboard" />
              </ListItem>
            </>
          )}
        </List>
      </Box>
    </SwipeableDrawer>
  );

  return (
    <>
      <AppBar 
        position="sticky" 
        color="default" 
        elevation={1}
        sx={{
          backdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(255,255,255,0.95)',
        }}
      >
        <Container maxWidth="xl" disableGutters={isMobile}>
          <Toolbar 
            disableGutters={isMobile}
            sx={{ 
              px: isMobile ? 1 : 2,
              minHeight: { xs: 56, sm: 64 },
            }}
          >
            {/* Logo & Menu Toggle */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              {isMobile && (
                <IconButton onClick={() => setMobileOpen(true)} sx={{ mr: 1 }}>
                  <MenuIcon />
                </IconButton>
              )}
              <Link href="/" style={{ textDecoration: 'none' }}>
                <Typography
                  variant={isSmallMobile ? 'body1' : 'h6'}
                  sx={{
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #7C3AED 0%, #F59E0B 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent',
                    fontSize: isSmallMobile ? '0.9rem' : '1.25rem',
                  }}
                >
                  Imama Bookstore
                </Typography>
              </Link>
            </Box>

            {/* Desktop Navigation */}
            {!isMobile && !isTablet && (
              <Box sx={{ display: 'flex', gap: 1, ml: 4 }}>
                {menuItems.map((item) => (
                  <Button
                    key={item.label}
                    component={Link}
                    href={item.href}
                    startIcon={item.icon}
                    sx={{ color: 'text.primary' }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Box>
            )}

            {/* Search Bar - Hide on small mobile, show on tablet/desktop */}
            {!isSmallMobile && (
              <Box sx={{ flex: 1, maxWidth: isMobile ? 200 : 400, mx: 2 }}>
                <SearchBar />
              </Box>
            )}

            {/* User Actions */}
            <Box sx={{ display: 'flex', gap: { xs: 0.5, sm: 1 }, alignItems: 'center' }}>
              <IconButton 
                component={Link} 
                href="/cart"
                sx={{ 
                  '& .MuiBadge-badge': {
                    fontSize: isSmallMobile ? '0.5rem' : '0.75rem',
                    minWidth: isSmallMobile ? 12 : 16,
                    height: isSmallMobile ? 12 : 16,
                  }
                }}
              >
                <Badge 
                  badgeContent={cartItems.length} 
                  color="primary"
                  max={99}
                >
                  <CartIcon sx={{ fontSize: isSmallMobile ? 20 : 24 }} />
                </Badge>
              </IconButton>

              {session ? (
                <>
                  <IconButton 
                    onClick={handleMenuOpen}
                    size={isSmallMobile ? 'small' : 'medium'}
                  >
                    <Avatar
                      src={session.user?.image || ''}
                      sx={{ 
                        width: isSmallMobile ? 28 : 32, 
                        height: isSmallMobile ? 28 : 32,
                        bgcolor: 'primary.main',
                        fontSize: isSmallMobile ? '0.75rem' : '0.875rem',
                      }}
                    >
                      {session.user?.name?.[0] || 'U'}
                    </Avatar>
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                  >
                    <MenuItem component={Link} href="/dashboard" onClick={handleMenuClose}>
                      Dashboard
                    </MenuItem>
                    <MenuItem component={Link} href="/library" onClick={handleMenuClose}>
                      My Library
                    </MenuItem>
                    {session.user?.isVerified && (
                      <MenuItem disabled>
                        <VerifiedIcon fontSize="small" sx={{ mr: 1, color: 'primary.main' }} />
                        Verified
                      </MenuItem>
                    )}
                    <Divider />
                    <MenuItem onClick={() => signOut()}>Logout</MenuItem>
                  </Menu>
                </>
              ) : (
                !isSmallMobile && (
                  <>
                    <Button component={Link} href="/login" startIcon={<LoginIcon />} size="small">
                      Login
                    </Button>
                    <Button
                      component={Link}
                      href="/register"
                      variant="contained"
                      startIcon={<RegisterIcon />}
                      size="small"
                    >
                      Sign Up
                    </Button>
                  </>
                )
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <Paper 
          sx={{ 
            position: 'fixed', 
            bottom: 0, 
            left: 0, 
            right: 0, 
            zIndex: 1100,
            display: { xs: 'block', md: 'none' },
            borderRadius: 0,
          }} 
          elevation={3}
        >
          <BottomNavigation
            value={bottomNavValue}
            onChange={(event, newValue) => {
              setBottomNavValue(newValue);
              router.push(bottomNavItems[newValue].href);
            }}
            sx={{ height: { xs: 56, sm: 60 } }}
          >
            {bottomNavItems.map((item, index) => (
              <BottomNavigationAction
                key={index}
                label={!isSmallMobile ? item.label : ''}
                icon={item.icon}
                sx={{ 
                  '& .MuiBottomNavigationAction-label': {
                    fontSize: '0.65rem',
                  }
                }}
              />
            ))}
          </BottomNavigation>
        </Paper>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenu}
    </>
  );
}