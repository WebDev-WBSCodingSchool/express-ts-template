import { z } from 'zod/v4';

export const blogPostInputSchema = z.object({
  title: z.string({ error: 'Title must be a string' }).min(1, {
    message: 'Title is required'
  }),
  content: z.string({ error: 'Content must be a string' }).min(1, {
    message: 'Content is required'
  })
});

export const blogPostSchema = blogPostInputSchema.extend({
  _id: z.string(),
  createdAt: z.string()
});
