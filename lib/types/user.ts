// lib/types/user.ts
export type UserRole = 'AUTHOR' | 'PUBLISHER' | 'BUYER';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  isVerified: boolean;
  verificationBadge?: VerificationBadge;
  stripeAccountId?: string;
  bio?: string;
  website?: string;
  socialLinks?: {
    twitter?: string;
    instagram?: string;
    facebook?: string;
    goodreads?: string;
  };
  totalRoyalties: number;
  createdAt: string;
}

export interface VerificationBadge {
  id: string;
  verificationMethod: 'AUTOMATED' | 'MANUAL';
  verificationScore: number;
  verifiedAt: string;
  expiresAt?: string;
  badgeType: 'BLUE_CHECKMARK' | 'GOLD_BADGE';
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
}