export interface GoogleReview {
  id: string;
  authorName: string;
  /** Must be copied verbatim from the Google Business Profile; never edited. */
  text: string;
  rating: number;
  relativeTime?: string;
  ownerReply?: string;
}

export interface OwnerMediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  altEn: string;
  altUr: string;
  width: number;
  height: number;
}

/**
 * REAL PROOF ONLY.
 * Paste verbatim customer reviews (name, exact text, owner reply if any)
 * directly from the Google Business Profile ("Lahore Tank Cleaner", 5.0 / 30 reviews).
 * Leave empty until verified verbatim reviews are supplied by the owner.
 */
export const GOOGLE_REVIEWS: GoogleReview[] = [];

/**
 * OWNER MEDIA ONLY (never reviewers' photos/videos and never AI-generated results).
 * The gallery renders automatically once at least 3 sharp items are added here.
 */
export const OWNER_MEDIA: OwnerMediaItem[] = [];
