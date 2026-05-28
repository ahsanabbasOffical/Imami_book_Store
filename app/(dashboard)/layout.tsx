// app/(dashboard)/layout.tsx
'use client';

import { Box, Container, Drawer, AppBar, Toolbar, Typography, List, ListItem, ListItemIcon, ListItemText, IconButton } from '@mui/material';
import { Menu as MenuIcon, Book, AttachMoney, People, Verified, Dashboard } from '@mui/icons-material';
import { useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';

const drawerWidth = 240;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = session?.user?.role === 'AUTHOR'
    ? [
        { text: 'Dashboard', icon: <Dashboard />, href: '/author' },
        { text: 'My Books', icon: <Book />, href: '/author/books' },
        { text: 'Earnings', icon: <AttachMoney />, href: '/author/earnings' },
        { text: 'Verification', icon: <Verified />, href: '/author/verification' },
      ]
    : session?.user?.role === 'PUBLISHER'
    ? [
        { text: 'Dashboard', icon: <Dashboard />, href: '/publisher' },
        { text: 'Books', icon: <Book />, href: '/publisher/books' },
        { text: 'Royalties', icon: <AttachMoney />, href: '/publisher/royalties' },
      ]
    : [
        { text: 'Dashboard', icon: <Dashboard />, href: '/admin' },
        { text: 'Users', icon: <People />, href: '/admin/users' },
        { text: 'Verifications', icon: <Verified />, href: '/admin/verifications' },
      ];

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setMobileOpen(!mobileOpen)}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            Dashboard - {session?.user?.role}
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
        }}
        open
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {menuItems.map((item) => (
              <ListItem key={item.text} component={Link} href={item.href}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}