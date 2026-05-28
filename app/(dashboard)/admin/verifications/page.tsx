// app/(dashboard)/admin/verifications/page.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  IconButton,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Card,
  CardContent,
  Rating,
  Divider,
  Alert,
  Snackbar,
  Tabs,
  Tab,
  Tooltip,
  LinearProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
} from '@mui/material';
import {
  Search as SearchIcon,
  Verified as VerifiedIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Visibility as ViewIcon,
  Description as DescriptionIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Language as WebsiteIcon,
  Twitter as TwitterIcon,
  Instagram as InstagramIcon,
  Facebook as FacebookIcon,
  Grade as GradeIcon,
  History as HistoryIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Types
interface VerificationRequest {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userAvatar?: string;
  userRole: 'AUTHOR' | 'PUBLISHER';
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  score: number;
  submittedData: {
    amazonAuthorPage?: string;
    goodreadsProfile?: string;
    totalSales?: number;
    awards?: string[];
    socialMediaFollowers?: number;
    twitter?: string;
    instagram?: string;
    facebook?: string;
    website?: string;
    bio?: string;
    publishedBooks?: Array<{
      title: string;
      isbn: string;
      publisher: string;
      year: number;
    }>;
    sampleWork?: string;
  };
  adminNotes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
}

interface VerificationStats {
  totalRequests: number;
  pendingRequests: number;
  approvedThisMonth: number;
  rejectedThisMonth: number;
  averageScore: number;
  highScoreRequests: number;
}

// Mock data - Replace with actual API calls
const mockVerificationRequests: VerificationRequest[] = [
  {
    id: '1',
    userId: 'user1',
    userName: 'John Doe',
    userEmail: 'john.doe@example.com',
    userRole: 'AUTHOR',
    status: 'PENDING',
    score: 85,
    submittedData: {
      amazonAuthorPage: 'https://amazon.com/author/johndoe',
      goodreadsProfile: 'https://goodreads.com/johndoe',
      totalSales: 25000,
      awards: ['Hugo Award Nominee 2023', 'Nebula Award 2022'],
      socialMediaFollowers: 45000,
      twitter: '@johndoe',
      instagram: '@johndoe.author',
      website: 'https://johndoe.com',
      bio: 'Bestselling author of science fiction novels...',
      publishedBooks: [
        { title: 'The Star Chronicles', isbn: '978-1234567890', publisher: 'Penguin Books', year: 2022 },
        { title: 'Future Dreams', isbn: '978-0987654321', publisher: 'HarperCollins', year: 2023 },
      ],
    },
    createdAt: '2024-11-25T10:30:00Z',
  },
  {
    id: '2',
    userId: 'user2',
    userName: 'Jane Smith',
    userEmail: 'jane.smith@example.com',
    userRole: 'AUTHOR',
    status: 'PENDING',
    score: 45,
    submittedData: {
      amazonAuthorPage: 'https://amazon.com/author/janesmith',
      totalSales: 5000,
      awards: [],
      socialMediaFollowers: 8000,
      website: 'https://janesmith.com',
      bio: 'Emerging author of mystery novels...',
      publishedBooks: [
        { title: 'Mystery at Midnight', isbn: '978-1122334455', publisher: 'Indie Published', year: 2024 },
      ],
    },
    createdAt: '2024-11-28T14:15:00Z',
  },
  {
    id: '3',
    userId: 'user3',
    userName: 'Robert Johnson',
    userEmail: 'robert@example.com',
    userRole: 'PUBLISHER',
    status: 'PENDING',
    score: 70,
    submittedData: {
      website: 'https://johnsonpublishing.com',
      totalSales: 150000,
      socialMediaFollowers: 25000,
      publishedBooks: [
        { title: "Author's Guide", isbn: '978-9988776655', publisher: 'Johnson Publishing', year: 2023 },
      ],
    },
    createdAt: '2024-11-20T09:00:00Z',
  },
];

const mockStats: VerificationStats = {
  totalRequests: 45,
  pendingRequests: 12,
  approvedThisMonth: 28,
  rejectedThisMonth: 5,
  averageScore: 68,
  highScoreRequests: 8,
};

export default function AdminVerificationsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();
  
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [tabValue, setTabValue] = useState(0);
  const [selectedRequest, setSelectedRequest] = useState<VerificationRequest | null>(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  // Redirect if not admin
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (session?.user?.role !== 'ADMIN') {
      router.push('/dashboard');
    }
  }, [status, session, router]);

  // Fetch verification requests - Replace with actual API call
  const { data: requests = mockVerificationRequests, isLoading } = useQuery({
    queryKey: ['admin-verifications', searchTerm, statusFilter, tabValue],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      let filtered = [...mockVerificationRequests];
      
      if (searchTerm) {
        filtered = filtered.filter(req => 
          req.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          req.userEmail.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      
      if (statusFilter !== 'ALL') {
        filtered = filtered.filter(req => req.status === statusFilter);
      }
      
      if (tabValue === 0) {
        filtered = filtered.filter(req => req.status === 'PENDING');
      } else if (tabValue === 1) {
        filtered = filtered.filter(req => req.status === 'APPROVED');
      } else if (tabValue === 2) {
        filtered = filtered.filter(req => req.status === 'REJECTED');
      }
      
      return filtered;
    },
    enabled: status === 'authenticated' && session?.user?.role === 'ADMIN',
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // Mutations
  const approveMutation = useMutation({
    mutationFn: async ({ requestId, notes }: { requestId: string; notes: string }) => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { requestId, notes };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-verifications'] });
      setSnackbar({ open: true, message: 'Verification request approved successfully', severity: 'success' });
      setReviewDialogOpen(false);
      setAdminNotes('');
    },
    onError: () => {
      setSnackbar({ open: true, message: 'Failed to approve request', severity: 'error' });
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async ({ requestId, reason }: { requestId: string; reason: string }) => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { requestId, reason };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-verifications'] });
      setSnackbar({ open: true, message: 'Verification request rejected', severity: 'warning' });
      setReviewDialogOpen(false);
      setRejectionReason('');
    },
    onError: () => {
      setSnackbar({ open: true, message: 'Failed to reject request', severity: 'error' });
    },
  });

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleViewDetails = (request: VerificationRequest) => {
    setSelectedRequest(request);
    setDetailsDialogOpen(true);
  };

  const handleOpenReview = (request: VerificationRequest) => {
    setSelectedRequest(request);
    setReviewDialogOpen(true);
  };

  const handleApprove = () => {
    if (selectedRequest) {
      approveMutation.mutate({ requestId: selectedRequest.id, notes: adminNotes });
    }
  };

  const handleReject = () => {
    if (selectedRequest) {
      rejectMutation.mutate({ requestId: selectedRequest.id, reason: rejectionReason });
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'success';
    if (score >= 50) return 'warning';
    return 'error';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED': return 'success';
      case 'REJECTED': return 'error';
      default: return 'warning';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (status === 'loading' || isLoading) {
    return (
      <Container maxWidth="xl">
        <Box sx={{ py: 4 }}>
          <LinearProgress />
          <Typography sx={{ mt: 2, textAlign: 'center' }}>Loading verification requests...</Typography>
        </Box>
      </Container>
    );
  }

  const pendingCount = requests.filter(r => r.status === 'PENDING').length;

  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography variant="h4" gutterBottom>
              Author & Publisher Verifications
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Review and manage verification requests from authors and publishers
            </Typography>
          </Box>
          <Tooltip title="Refresh">
            <IconButton onClick={() => queryClient.invalidateQueries({ queryKey: ['admin-verifications'] })}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card>
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Total Requests
                </Typography>
                <Typography variant="h4">{mockStats.totalRequests}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card sx={{ bgcolor: pendingCount > 0 ? 'warning.light' : 'background.paper' }}>
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Pending Review
                </Typography>
                <Typography variant="h4" color={pendingCount > 0 ? 'warning.main' : 'text.primary'}>
                  {pendingCount}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card>
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Approved This Month
                </Typography>
                <Typography variant="h4" color="success.main">
                  {mockStats.approvedThisMonth}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card>
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Rejected This Month
                </Typography>
                <Typography variant="h4" color="error.main">
                  {mockStats.rejectedThisMonth}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card>
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Avg. Score
                </Typography>
                <Typography variant="h4">{mockStats.averageScore}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ mb: 3 }}>
          <Tabs
            value={tabValue}
            onChange={(e, v) => setTabValue(v)}
            indicatorColor="primary"
            textColor="primary"
          >
            <Tab label={`Pending (${pendingCount})`} />
            <Tab label="Approved" />
            <Tab label="Rejected" />
            <Tab label="All Requests" />
          </Tabs>
        </Paper>

        {/* Search and Filter */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={8}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth size="small">
                <InputLabel>Status Filter</InputLabel>
                <Select
                  value={statusFilter}
                  label="Status Filter"
                  onChange={(e: SelectChangeEvent) => setStatusFilter(e.target.value)}
                >
                  <MenuItem value="ALL">All Status</MenuItem>
                  <MenuItem value="PENDING">Pending</MenuItem>
                  <MenuItem value="APPROVED">Approved</MenuItem>
                  <MenuItem value="REJECTED">Rejected</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>

        {/* Verification Requests Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Applicant</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Score</TableCell>
                <TableCell>Submitted</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {requests
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((request) => (
                  <TableRow key={request.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar src={request.userAvatar} sx={{ width: 40, height: 40 }}>
                          {request.userName[0]}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight="bold">
                            {request.userName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {request.userEmail}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={request.userRole}
                        size="small"
                        color={request.userRole === 'AUTHOR' ? 'primary' : 'secondary'}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip
                          label={`${request.score}%`}
                          size="small"
                          color={getScoreColor(request.score) as any}
                        />
                        <Tooltip title="Verification Score">
                          <GradeIcon fontSize="small" color="action" />
                        </Tooltip>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Tooltip title={formatDate(request.createdAt)}>
                        <span>{new Date(request.createdAt).toLocaleDateString()}</span>
                      </Tooltip>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={request.status}
                        size="small"
                        color={getStatusColor(request.status) as any}
                        icon={request.status === 'APPROVED' ? <VerifiedIcon /> : undefined}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="View Details">
                        <IconButton
                          size="small"
                          color="info"
                          onClick={() => handleViewDetails(request)}
                        >
                          <ViewIcon />
                        </IconButton>
                      </Tooltip>
                      {request.status === 'PENDING' && (
                        <Tooltip title="Review Request">
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => handleOpenReview(request)}
                          >
                            <CheckCircleIcon />
                          </IconButton>
                        </Tooltip>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              {requests.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    <Typography variant="body1" color="text.secondary" sx={{ py: 4 }}>
                      No verification requests found
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25, 50]}
            component="div"
            count={requests.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </TableContainer>
      </Box>

      {/* Details Dialog */}
      <Dialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Verification Request Details</Typography>
            {selectedRequest && (
              <Chip
                label={selectedRequest.status}
                color={getStatusColor(selectedRequest.status) as any}
                size="small"
              />
            )}
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {selectedRequest && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {/* Applicant Info */}
              <Box>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Applicant Information
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <PersonIcon fontSize="small" color="action" />
                      <Typography variant="body2">
                        <strong>Name:</strong> {selectedRequest.userName}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <EmailIcon fontSize="small" color="action" />
                      <Typography variant="body2">
                        <strong>Email:</strong> {selectedRequest.userEmail}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <DescriptionIcon fontSize="small" color="action" />
                      <Typography variant="body2">
                        <strong>Role:</strong> {selectedRequest.userRole}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <HistoryIcon fontSize="small" color="action" />
                      <Typography variant="body2">
                        <strong>Submitted:</strong> {formatDate(selectedRequest.createdAt)}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Box>

              <Divider />

              {/* Verification Score */}
              <Box>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Verification Score
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Typography variant="h3" color={getScoreColor(selectedRequest.score) + '.main'}>
                    {selectedRequest.score}%
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={selectedRequest.score}
                    sx={{ flex: 1, height: 10, borderRadius: 5 }}
                    color={getScoreColor(selectedRequest.score) as any}
                  />
                </Box>
              </Box>

              <Divider />

              {/* Submitted Data */}
              <Box>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Submitted Information
                </Typography>
                
                {selectedRequest.submittedData.bio && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Biography
                    </Typography>
                    <Typography variant="body2">{selectedRequest.submittedData.bio}</Typography>
                  </Box>
                )}

                <Grid container spacing={2}>
                  {selectedRequest.submittedData.website && (
                    <Grid item xs={12} md={6}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <WebsiteIcon fontSize="small" color="action" />
                        <Typography variant="body2">
                          <strong>Website:</strong>{' '}
                          <a href={selectedRequest.submittedData.website} target="_blank" rel="noopener noreferrer">
                            {selectedRequest.submittedData.website}
                          </a>
                        </Typography>
                      </Box>
                    </Grid>
                  )}
                  {selectedRequest.submittedData.amazonAuthorPage && (
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2">
                        <strong>Amazon Author Page:</strong>{' '}
                        <a href={selectedRequest.submittedData.amazonAuthorPage} target="_blank" rel="noopener noreferrer">
                          View Profile
                        </a>
                      </Typography>
                    </Grid>
                  )}
                  {selectedRequest.submittedData.goodreadsProfile && (
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2">
                        <strong>Goodreads:</strong>{' '}
                        <a href={selectedRequest.submittedData.goodreadsProfile} target="_blank" rel="noopener noreferrer">
                          View Profile
                        </a>
                      </Typography>
                    </Grid>
                  )}
                </Grid>

                {(selectedRequest.submittedData.twitter || selectedRequest.submittedData.instagram || selectedRequest.submittedData.facebook) && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Social Media
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      {selectedRequest.submittedData.twitter && (
                        <Chip
                          icon={<TwitterIcon />}
                          label={selectedRequest.submittedData.twitter}
                          size="small"
                          variant="outlined"
                        />
                      )}
                      {selectedRequest.submittedData.instagram && (
                        <Chip
                          icon={<InstagramIcon />}
                          label={selectedRequest.submittedData.instagram}
                          size="small"
                          variant="outlined"
                        />
                      )}
                      {selectedRequest.submittedData.facebook && (
                        <Chip
                          icon={<FacebookIcon />}
                          label={selectedRequest.submittedData.facebook}
                          size="small"
                          variant="outlined"
                        />
                      )}
                    </Box>
                  </Box>
                )}

                {selectedRequest.submittedData.totalSales && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2">
                      <strong>Total Sales:</strong> {selectedRequest.submittedData.totalSales.toLocaleString()} copies
                    </Typography>
                  </Box>
                )}

                {selectedRequest.submittedData.socialMediaFollowers && (
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="body2">
                      <strong>Social Media Followers:</strong> {selectedRequest.submittedData.socialMediaFollowers.toLocaleString()}
                    </Typography>
                  </Box>
                )}

                {selectedRequest.submittedData.awards && selectedRequest.submittedData.awards.length > 0 && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Awards & Achievements
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {selectedRequest.submittedData.awards.map((award, index) => (
                        <Chip key={index} label={award} size="small" color="secondary" />
                      ))}
                    </Box>
                  </Box>
                )}

                {selectedRequest.submittedData.publishedBooks && selectedRequest.submittedData.publishedBooks.length > 0 && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Published Books
                    </Typography>
                    <TableContainer component={Paper} variant="outlined">
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Title</TableCell>
                            <TableCell>ISBN</TableCell>
                            <TableCell>Publisher</TableCell>
                            <TableCell>Year</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {selectedRequest.submittedData.publishedBooks.map((book, index) => (
                            <TableRow key={index}>
                              <TableCell>{book.title}</TableCell>
                              <TableCell>{book.isbn}</TableCell>
                              <TableCell>{book.publisher}</TableCell>
                              <TableCell>{book.year}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Box>
                )}
              </Box>

              {selectedRequest.adminNotes && (
                <>
                  <Divider />
                  <Box>
                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                      Admin Notes
                    </Typography>
                    <Alert severity="info">{selectedRequest.adminNotes}</Alert>
                  </Box>
                </>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailsDialogOpen(false)}>Close</Button>
          {selectedRequest?.status === 'PENDING' && (
            <Button
              variant="contained"
              color="primary"
              onClick={() => {
                setDetailsDialogOpen(false);
                handleOpenReview(selectedRequest);
              }}
            >
              Review Request
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Review Dialog */}
      <Dialog
        open={reviewDialogOpen}
        onClose={() => setReviewDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Review Verification Request</DialogTitle>
        <DialogContent>
          {selectedRequest && (
            <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Alert severity="info">
                <Typography variant="body2">
                  <strong>Applicant:</strong> {selectedRequest.userName} ({selectedRequest.userRole})
                </Typography>
                <Typography variant="body2">
                  <strong>Score:</strong> {selectedRequest.score}%
                </Typography>
              </Alert>

              <TextField
                fullWidth
                multiline
                rows={4}
                label="Admin Notes (Optional)"
                placeholder="Add any notes about this verification decision..."
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
              />

              {rejectionReason && (
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Rejection Reason"
                  placeholder="Please provide a reason for rejection..."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  error={!rejectionReason}
                  helperText="Reason is required for rejection"
                />
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => {
            setReviewDialogOpen(false);
            setAdminNotes('');
            setRejectionReason('');
          }}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setRejectionReason('Rejection reason field');
              if (!rejectionReason) {
                setSnackbar({ open: true, message: 'Please provide a rejection reason', severity: 'error' });
                return;
              }
              handleReject();
            }}
            color="error"
            variant="outlined"
          >
            Reject
          </Button>
          <Button onClick={handleApprove} variant="contained" color="success">
            Approve & Verify
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}