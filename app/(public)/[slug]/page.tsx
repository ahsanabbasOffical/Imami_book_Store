// app/(public)/[slug]/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import { Container, Typography, Box, Button, Paper } from '@mui/material';
import MainLayout from '@/components/layout/MainLayout';
import { useEffect, useState } from 'react';

// This is a catch-all page for dynamic routes like:
// /about, /contact, /privacy, /terms, /faq, etc.

interface PageContent {
  title: string;
  content: string;
  lastUpdated?: string;
}

const pageContents: Record<string, PageContent> = {
  about: {
    title: 'About Us',
    content: `
      Welcome to Imama Bookstore, the premier marketplace for eBooks and AI-generated audiobooks.
      
      Our mission is to connect readers with quality content from verified authors and publishers. We believe in making literature accessible to everyone through innovative technology.

      Founded in 2024, we've already helped thousands of readers discover their next great read. Our platform features:
      • Verified authors and publishers
      • AI-generated audiobooks
      • Instant delivery
      • Secure payments
      
      Join our community of book lovers today!
    `,
    lastUpdated: '2024-01-15',
  },
  contact: {
    title: 'Contact Us',
    content: `
      We'd love to hear from you!
      
      Email: support@imamabookstore.com
      Phone: +1 (555) 123-4567
      Address: 123 Book Street, Reading, NY 10001
      
      Business Hours:
      Monday - Friday: 9:00 AM - 6:00 PM EST
      Saturday: 10:00 AM - 4:00 PM EST
      Sunday: Closed
      
      For author inquiries: authors@imamabookstore.com
      For publisher partnerships: publishers@imamabookstore.com
    `,
    lastUpdated: '2024-01-10',
  },
  privacy: {
    title: 'Privacy Policy',
    content: `
      Last Updated: January 1, 2024
      
      1. Information We Collect
      We collect information you provide directly to us, such as when you create an account, purchase a book, or contact us for support.
      
      2. How We Use Your Information
      We use the information we collect to provide, maintain, and improve our services, process transactions, and communicate with you.
      
      3. Sharing of Information
      We do not share your personal information with third parties except as necessary to provide our services or as required by law.
      
      4. Data Security
      We implement appropriate technical and organizational measures to protect your personal information.
      
      5. Your Rights
      You have the right to access, correct, or delete your personal information at any time.
    `,
    lastUpdated: '2024-01-01',
  },
  terms: {
    title: 'Terms of Service',
    content: `
      Last Updated: January 1, 2024
      
      1. Acceptance of Terms
      By accessing or using Imama Bookstore, you agree to be bound by these Terms of Service.
      
      2. User Accounts
      You are responsible for maintaining the security of your account and for any activities that occur under your account.
      
      3. Purchases and Refunds
      All purchases are final. Refunds are available within 7 days of purchase for unused content.
      
      4. Intellectual Property
      Books and content on our platform are protected by copyright and other intellectual property laws.
      
      5. Prohibited Conduct
      You may not copy, distribute, or resell any content from our platform without authorization.
    `,
    lastUpdated: '2024-01-01',
  },
  faq: {
    title: 'Frequently Asked Questions',
    content: `
      Q: How do I purchase a book?
      A: Simply browse our collection, click on any book, and select "Add to Cart". Then proceed to checkout.
      
      Q: What formats are available?
      A: We offer eBooks (EPUB/PDF) and AI-generated audiobooks (MP3).
      
      Q: How do I get verified as an author?
      A: After registering as an author, go to your dashboard and click "Apply for Verification". Submit your credentials and our team will review your application.
      
      Q: How are audiobooks generated?
      A: We use advanced AI text-to-speech technology to convert eBooks into professional-quality audiobooks.
      
      Q: What is your refund policy?
      A: We offer refunds within 7 days of purchase for unused content.
      
      Q: How do I contact support?
      A: Email us at support@imamabookstore.com or use our contact form.
    `,
    lastUpdated: '2024-01-20',
  },
  'become-author': {
    title: 'Become an Author',
    content: `
      Join our community of verified authors!
      
      Benefits:
      • Earn up to 70% royalties
      • Free audiobook generation for your books
      • Verified author badge
      • Access to analytics dashboard
      • Marketing and promotion tools
      
      Requirements:
      • Have at least one published book
      • Provide proof of authorship
      • Agree to our terms of service
      
      To apply, register as an author and submit your verification request from your dashboard.
    `,
    lastUpdated: '2024-01-15',
  },
  copyright: {
    title: 'Copyright Information',
    content: `
      All content on Imama Bookstore is protected by copyright law.
      
      DMCA Compliance
      We respect the intellectual property rights of others. If you believe that your work has been copied in a way that constitutes copyright infringement, please contact us.
      
      To file a DMCA notice, please provide:
      • Your contact information
      • Identification of the copyrighted work
      • Identification of the infringing material
      • A statement of good faith belief
      • Your signature
      
      Send DMCA notices to: copyright@imamabookstore.com
    `,
    lastUpdated: '2024-01-10',
  },
  help: {
    title: 'Help Center',
    content: `
      How can we help you?
      
      Getting Started
      • Create an account to start purchasing books
      • Browse our collection by genre or author
      • Save your favorite books to wishlist
      
      Purchasing
      • Add books to cart and checkout securely
      • Download eBooks immediately after purchase
      • Generate audiobooks from your purchased eBooks
      
      Account Management
      • Update your profile information
      • View purchase history
      • Manage notifications
      
      Need more help? Contact our support team at support@imamabookstore.com
    `,
    lastUpdated: '2024-01-05',
  },
  'new-releases': {
    title: 'New Releases',
    content: `
      Check back soon for our latest book releases!
      
      Our new releases section features:
      • Recently published books
      • New authors on our platform
      • Latest audiobook additions
      • Monthly bestsellers
      
      Stay tuned for updates!
    `,
    lastUpdated: '2024-01-25',
  },
};

export default function PublicPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  
  const [loading, setLoading] = useState(true);
  const [pageData, setPageData] = useState<PageContent | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      const content = pageContents[slug];
      if (content) {
        setPageData(content);
        setNotFound(false);
      } else {
        setNotFound(true);
      }
      setLoading(false);
    }, 100);
  }, [slug]);

  if (loading) {
    return (
      <MainLayout>
        <Container maxWidth="lg">
          <Box sx={{ py: 8, textAlign: 'center' }}>
            <Typography>Loading...</Typography>
          </Box>
        </Container>
      </MainLayout>
    );
  }

  if (notFound) {
    return (
      <MainLayout>
        <Container maxWidth="lg">
          <Box sx={{ py: 8, textAlign: 'center' }}>
            <Typography variant="h4" gutterBottom>
              Page Not Found
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              The page you're looking for doesn't exist.
            </Typography>
            <Button variant="contained" onClick={() => router.push('/')}>
              Go Home
            </Button>
          </Box>
        </Container>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Container maxWidth="lg">
        <Box sx={{ py: 6 }}>
          <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, borderRadius: 3 }}>
            <Typography variant="h3" gutterBottom fontWeight="bold">
              {pageData?.title}
            </Typography>
            
            {pageData?.lastUpdated && (
              <Typography variant="caption" color="text.secondary" sx={{ mb: 3, display: 'block' }}>
                Last updated: {new Date(pageData.lastUpdated).toLocaleDateString()}
              </Typography>
            )}
            
            <Divider sx={{ my: 3 }} />
            
            <Typography
              variant="body1"
              component="div"
              sx={{
                whiteSpace: 'pre-wrap',
                lineHeight: 1.8,
                '& p': { mb: 2 },
              }}
            >
              {pageData?.content.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </Typography>
          </Paper>
        </Box>
      </Container>
    </MainLayout>
  );
}