export interface VerifiedTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
}

/**
 * Only genuine, verified mentor or collaborator quotes may be added here.
 * Remains empty (and hidden from rendering) until real feedback is supplied.
 */
export const VERIFIED_TESTIMONIALS: readonly VerifiedTestimonial[] = [];

