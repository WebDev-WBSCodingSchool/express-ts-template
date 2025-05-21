import { z } from 'zod/v4';
import { blogPostSchema, blogPostInputSchema } from '@/schemas';

export type BlogPostInput = z.infer<typeof blogPostInputSchema>;
export type BlogPost = z.infer<typeof blogPostSchema>;
