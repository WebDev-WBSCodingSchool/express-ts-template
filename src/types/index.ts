declare module 'express-serve-static-core' {
  interface Request {
    myProp?: string;
  }
}

import { z } from 'zod/v4';
import { blogPostSchema, blogPostInputSchema } from '@/schemas';

export type BlogPostInputDTO = z.infer<typeof blogPostInputSchema>;
export type BlogPostDTO = z.infer<typeof blogPostSchema>;
