import { Router } from 'express';
import { validateBody } from '#middleware';
import {
  createBlogPost,
  getAllBlogPosts,
  getBlogPostById,
  updateBlogPost,
  deleteBlogPost
} from './blog-posts.controller.ts';
import { blogPostInputSchema } from './blog-posts.schemas.ts';

export const blogPostRoutes = Router();

blogPostRoutes
  .route('/')
  .get(getAllBlogPosts)
  .post(validateBody(blogPostInputSchema), createBlogPost);
blogPostRoutes
  .route('/:id')
  .get(getBlogPostById)
  .put(validateBody(blogPostInputSchema), updateBlogPost)
  .delete(deleteBlogPost);
