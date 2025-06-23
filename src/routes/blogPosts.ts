import { Router } from 'express';
import {
  createBlogPost,
  getAllBlogPosts,
  getBlogPostById,
  updateBlogPost,
  deleteBlogPost
} from '@/controllers';

const blogPostRouter = Router();

blogPostRouter.route('/').get(getAllBlogPosts).post(createBlogPost);
blogPostRouter.route('/:id').get(getBlogPostById).put(updateBlogPost).delete(deleteBlogPost);

export default blogPostRouter;
