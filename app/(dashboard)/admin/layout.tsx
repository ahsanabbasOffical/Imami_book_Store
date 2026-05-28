// app/(dashboard)/admin/layout.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Collapse,
  Chip,
  Badge,
  Tooltip,
  useMediaQuery,
  useTheme,
  Breadcrumbs,
  Link as MuiLink,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Verified as VerifiedIcon,
  Book as BookIcon,
  Payments as PaymentsIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  Logout as LogoutIcon,
  ExpandLess,
  ExpandMore,
  Assessment as AssessmentIcon,
  ReportProblem as ReportProblemIcon,
  Message as MessageIcon,
  LibraryBooks as LibraryBooksIcon,
  AttachMoney as MoneyIcon,
  Security as SecurityIcon,
  ExpandMore as ExpandMoreIcon,
  ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';
import { useSession, signOut } from 'next-auth/react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

const drawerWidth = 280;

// Navigation items configuration
const navigationItems = [
  {
    title: 'Dashboard',
    icon: <DashboardIcon />,
    path: '/admin',
    exact: true,
  },
  {
    title: 'User Management',
    icon: <PeopleIcon />,
    path: '/admin/users',
    children: [
      { title: 'All Users', path: '/admin/users' },
      { title: 'Authors', path: '/admin/users/authors' },
      { title: 'Publishers', path: '/admin/users/publishers' },
      { title: 'Admins', path: '/admin/users/admins' },
    ],
  },
  {
    title: 'Verifications',
    icon: <VerifiedIcon />,
    path: '/admin/verifications',
    badge: '12',
    children: [
      { title: 'Pending Reviews', path: '/admin/verifications/pending', badge: '12' },
      { title: 'Approved', path: '/admin/verifications/approved' },
      { title: 'Rejected', path: '/admin/verifications/rejected' },
    ],
  },
  {
    title: 'Book Management',
    icon: <BookIcon />,
    path: '/admin/books',
    children: [
      { title: 'All Books', path: '/admin/books' },
      { title: 'Pending Review', path: '/admin/books/pending' },
      { title: 'Reported Content', path: '/admin/books/reported' },
    ],
  },
  {
    title: 'Financial',
    icon: <MoneyIcon />,
    path: '/admin/financial',
    children: [
      { title: 'Transactions', path: '/admin/financial/transactions' },
      { title: 'Royalties', path: '/admin/financial/royalties' },
      { title: 'Payouts', path: '/admin/financial/payouts' },
    ],
  },
  {
    title: 'Analytics',
    icon: <AssessmentIcon />,
    path: '/admin/analytics',
    children: [
      { title: 'Sales Report', path: '/admin/analytics/sales' },
      { title: 'User Growth', path: '/admin/analytics/users' },
      { title: 'Revenue Report', path: '/admin/analytics/revenue' },
    ],
  },
  {
    title: 'Reports',
    icon: <ReportProblemIcon />,
    path: '/admin/reports',
    children: [
      { title: 'Content Reports', path: '/admin/reports/content' },
      { title: 'User Reports', path: '/admin/reports/users' },
      { title: 'Disputes', path: '/admin/reports/disputes' },
    ],
  },
  {
    title: 'Support Tickets',
    icon: <MessageIcon />,
    path: '/admin/support',
    badge: '3',
  },
  {
    title: 'Platform Settings',
    icon: <SettingsIcon />,
    path: '/admin/settings',
    children: [
      { title: 'General', path: '/admin/settings/general' },
      { title: 'Payment Settings', path: '/admin/settings/payment' },
      { title: 'Email Templates', path: '/admin/settings/email' },
      { title: 'TTS Settings', path: '/admin/settings/tts' },
    ],
  },
];

interface NavigationItem {
  title: string;
  icon: React.ReactNode;
  path: string;
  badge?: string;
  exact?: boolean;
  children?: NavigationItem[];
}

function NavItem({ item, depth = 0, openMenus, toggleMenu, currentPath }: { 
  item: NavigationItem; 
  depth?: number; 
  openMenus: Record<string, boolean>;
  toggleMenu: (path: string) => void;
  currentPath: string;
}) {
  const hasChildren = item.children && item.children.length > 0;
  const isOpen = openMenus[item.path];
  const isActive = item.exact 
    ? currentPath === item.path
    : currentPath.startsWith(item.path);

  return (
    <Box>
      <ListItem disablePadding sx={{ display: 'block' }}>
        <ListItemButton
          component={hasChildren ? 'div' : Link}
          href={hasChildren ? undefined : item.path}
          onClick={hasChildren ? () => toggleMenu(item.path) : undefined}
          selected={isActive && !hasChildren}
          sx={{
            minHeight: 48,
            justifyContent: depth > 0 ? 'flex-start' : 'initial',
            px: depth > 0 ? 4 : 2.5,
            pl: depth > 0 ? 4 + (depth * 2) : 2.5,
            '&.Mui-selected': {
              backgroundColor: 'primary.light',
              color: 'primary.main',
              '&:hover': {
                backgroundColor: 'primary.light',
              },
              '& .MuiListItemIcon-root': {
                color: 'primary.main',
              },
            },
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 0,
              mr: 2,
              justifyContent: 'center',
              color: isActive ? 'primary.main' : 'inherit',
            }}
          >
            {item.icon}
          </ListItemIcon>
          <ListItemText 
            primary={item.title} 
            sx={{ 
              opacity: 1,
              '& .MuiTypography-root': {
                fontWeight: isActive ? 600 : 400,
              },
            }} 
          />
          {item.badge && (
            <Chip
              label={item.badge}
              size="small"
              color="error"
              sx={{ height: 20, fontSize: '0.625rem' }}
            />
          )}
          {hasChildren && (isOpen ? <ExpandLess /> : <ExpandMore />)}
        </ListItemButton>
      </ListItem>
      
      {hasChildren && (
        <Collapse in={isOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {item.children!.map((child) => (
              <NavItem
                key={child.path}
                item={child}
                depth={depth + 1}
                openMenus={openMenus}
                toggleMenu={toggleMenu}
                currentPath={currentPath}
              />
            ))}
          </List>
        </Collapse>
      )}
    </Box>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
  const [notificationsAnchor, setNotificationsAnchor] = useState<null | HTMLElement>(null);

  // Redirect if not admin
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (session?.user?.role !== 'ADMIN') {
      router.push('/dashboard');
    }
  }, [status, session, router]);

  // Auto-expand menus based on current path
  useEffect(() => {
    const newOpenMenus: Record<string, boolean> = {};
    navigationItems.forEach(item => {
      if (item.children && pathname.startsWith(item.path)) {
        newOpenMenus[item.path] = true;
      }
    });
    setOpenMenus(prev => ({ ...prev, ...newOpenMenus }));
  }, [pathname]);

  const toggleMenu = (path: string) => {
    setOpenMenus(prev => ({ ...prev, [path]: !prev[path] }));
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push('/login');
  };

  const handleNotificationsOpen = (event: React.MouseEvent<HTMLElement>) => {
    setNotificationsAnchor(event.currentTarget);
  };

  const handleNotificationsClose = () => {
    setNotificationsAnchor(null);
  };

  if (status === 'loading') {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  if (session?.user?.role !== 'ADMIN') {
    return null;
  }

  // Generate breadcrumbs from pathname
  const getBreadcrumbs = () => {
    const paths = pathname.split('/').filter(p => p && p !== 'admin');
    const breadcrumbs = [{ title: 'Dashboard', path: '/admin' }];
    
    let currentPath = '/admin';
    for (const path of paths) {
      currentPath += `/${path}`;
      const title = path.charAt(0).toUpperCase() + path.slice(1);
      breadcrumbs.push({ title, path: currentPath });
    }
    
    return breadcrumbs;
  };

  const drawer = (
    <Box>
      <Toolbar sx={{ px: 2 }}>
        <Typography variant="h6" fontWeight="bold" sx={{ flexGrow: 1 }}>
          Admin Portal
        </Typography>
        <Chip 
          label="ADMIN" 
          size="small" 
          color="primary" 
          variant="outlined"
        />
      </Toolbar>
      <Divider />
      <List sx={{ px: 1 }}>
        {navigationItems.map((item) => (
          <NavItem
            key={item.path}
            item={item}
            openMenus={openMenus}
            toggleMenu={toggleMenu}
            currentPath={pathname}
          />
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          backgroundColor: 'background.paper',
          color: 'text.primary',
          boxShadow: 1,
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          
          {/* Breadcrumbs */}
          <Breadcrumbs 
            separator={<ChevronRightIcon fontSize="small" />}
            sx={{ flexGrow: 1 }}
          >
            {getBreadcrumbs().map((crumb, index) => (
              <MuiLink
                key={crumb.path}
                component={Link}
                href={crumb.path}
                underline="hover"
                color={index === getBreadcrumbs().length - 1 ? 'text.primary' : 'text.secondary'}
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                {crumb.title}
              </MuiLink>
            ))}
          </Breadcrumbs>
          
          {/* Notifications */}
          <Tooltip title="Notifications">
            <IconButton onClick={handleNotificationsOpen} color="inherit">
              <Badge badgeContent={3} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>
          
          {/* Profile Menu */}
          <IconButton
            onClick={handleProfileMenuOpen}
            sx={{ ml: 1 }}
          >
            <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
              {session?.user?.name?.[0] || 'A'}
            </Avatar>
          </IconButton>
          
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleProfileMenuClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <MenuItem component={Link} href="/admin/profile" onClick={handleProfileMenuClose}>
              <ListItemIcon><SettingsIcon fontSize="small" /></ListItemIcon>
              Profile Settings
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>
              <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Notifications Menu */}
      <Menu
        anchorEl={notificationsAnchor}
        open={Boolean(notificationsAnchor)}
        onClose={handleNotificationsClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        PaperProps={{ sx: { width: 320, maxHeight: 400 } }}
      >
        <MenuItem>
          <Box>
            <Typography variant="subtitle2">New Verification Request</Typography>
            <Typography variant="caption" color="text.secondary">5 minutes ago</Typography>
          </Box>
        </MenuItem>
        <MenuItem>
          <Box>
            <Typography variant="subtitle2">Reported Content Review</Typography>
            <Typography variant="caption" color="text.secondary">1 hour ago</Typography>
          </Box>
        </MenuItem>
        <Divider />
        <MenuItem component={Link} href="/admin/notifications">
          <Typography variant="body2" color="primary" align="center" sx={{ width: '100%' }}>
            View All Notifications
          </Typography>
        </MenuItem>
      </Menu>

      {/* Sidebar Drawer */}
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        {/* Mobile drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        
        {/* Desktop drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          minHeight: '100vh',
          backgroundColor: 'background.default',
        }}
      >
        <Toolbar /> {/* Spacer for fixed AppBar */}
        {children}
      </Box>
    </Box>
  );
}