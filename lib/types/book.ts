// lib/types/book.ts
export interface Book {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  content: string; // Base64 or URL to encrypted content
  price: number; // Price in PKR
  pages?: number;
  language: string;
  genre: string;
  tags: string[];
  ttsStatus: 'NOT_STARTED' | 'QUEUED' | 'GENERATING' | 'COMPLETED' | 'FAILED';
  ttsProgress: number;
  authorId: string;
  author: Author;
  publisherId?: string;
  publisher?: Publisher;
  status: 'DRAFT' | 'PUBLISHED';
  publishedAt?: string;
  salesCount: number;
  rating: number;
  reviews: Review[];
  isInLibrary?: boolean; // For buyers to track purchased books
  createdAt: string;
  updatedAt: string;
}

export interface Purchase {
  id: string;
  bookId: string;
  book: Book;
  userId: string;
  amount: number; // in PKR
  purchasedAt: string;
  expiresAt?: string;
  accessType: 'PURCHASE' | 'SUBSCRIPTION' | 'RENTAL';
}