/**
 * ScolerBites Type Definitions
 */

export type UserRole = 'student' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  walletBalance: number;
  purchasedItems: string[]; // List of resourceIds
  avatarUrl?: string;
  createdAt: string;
}

export type ResourceCategory = 
  | 'Engineering' 
  | 'Medicine' 
  | 'Computer Science' 
  | 'Business & Finance' 
  | 'Mathematics' 
  | 'Humanities';

export type ResourceType = 'notes' | 'ebook';

export interface StudyResource {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  type: ResourceType;
  price: number; // 0 for free, or price in dollars
  authorName: string;
  authorId: string;
  rating: number; // average rating (0-5)
  pages: number;
  sizeMB: number;
  thumbnailUrl: string; // generated preview image or category icon
  previewText: string; // readable online sample
  fullContent: string; // complete text, accessible only after unlock/purchase
  downloadsCount: number;
  isFeatured?: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  resourceId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface PurchaseTransaction {
  id: string;
  userId: string;
  resourceId: string;
  resourceTitle: string;
  price: number;
  createdAt: string;
}
