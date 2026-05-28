// lib/hooks/useBooks.ts
import { useQuery } from '@tanstack/react-query';
import { Book } from '@/lib/types/book';

const fetchBooks = async (page: number): Promise<Book[]> => {
  // Mock API call - replace with actual
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: '1',
          title: 'The Midnight Library',
          slug: 'the-midnight-library',
          description: 'A wonderful book',
          coverImage: 'https://via.placeholder.com/300',
          price: 24.99,
          genre: 'Fiction',
          language: 'English',
          tags: [],
          ttsStatus: 'NOT_STARTED',
          ttsProgress: 0,
          authorId: '1',
          author: {
            id: '1',
            name: 'Matt Haig',
            email: 'matt@example.com',
            isVerified: true,
            totalBooks: 5,
            totalSales: 10000,
          },
          status: 'PUBLISHED',
          salesCount: 1000,
          rating: 4.8,
          reviews: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ]);
    }, 1000);
  });
};

export const useBooks = (page: number = 1) => {
  return useQuery({
    queryKey: ['books', page],
    queryFn: () => fetchBooks(page),
  });
};