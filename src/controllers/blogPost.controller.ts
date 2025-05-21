import { Request, Response } from 'express';
import { z } from 'zod/v4';
import { blogPostInputSchema } from '@/schemas';
import { BlogPost, BlogPostInput } from '@/types';
import { BlogPostModel } from '@/models';

export const createBlogPost = async (
  req: Request<{}, {}, BlogPostInput>,
  res: Response<BlogPost>
) => {
  const result = blogPostInputSchema.safeParse(req.body);
  if (!result.success) {
    throw new Error(z.prettifyError(result.error), { cause: { status: 400 } });
  }
  const data = result.data;
  const newPostDoc = await BlogPostModel.create(data);
  const newPost = newPostDoc.toJSON<BlogPost>({ versionKey: false });
  res.status(201).json(newPost);
};

export const getAllBlogPosts = async (req: Request, res: Response<BlogPost[]>) => {
  const posts = await BlogPostModel.find()
    .lean<BlogPost[]>()
    .select('-__v')
    .sort({ createdAt: -1 });
  res.status(200).json(posts);
};

export const getBlogPostById = async (req: Request<{ id: string }>, res: Response<BlogPost>) => {
  const post = await BlogPostModel.findById(req.params.id).lean<BlogPost>().select('-__v');
  if (!post) {
    throw new Error('Post not found', { cause: { status: 404 } });
  }
  res.status(200).json(post);
};

export const updateBlogPost = async (
  req: Request<{ id: string }, {}, BlogPostInput>,
  res: Response<BlogPost>
) => {
  const result = blogPostInputSchema.safeParse(req.body);
  if (!result.success) {
    throw new Error(z.prettifyError(result.error), { cause: { status: 400 } });
  }
  const updated = await BlogPostModel.findByIdAndUpdate(req.params.id, result.data, { new: true })
    .lean<BlogPost>()
    .select('-__v');
  if (!updated) {
    throw new Error('Post not found', { cause: { status: 404 } });
  }
  res.status(200).json(updated);
};

export const deleteBlogPost = async (
  req: Request<{ id: string }>,
  res: Response<{ message: string }>
) => {
  const deleted = await BlogPostModel.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new Error('Post not found', { cause: { status: 404 } });
  }
  res.status(200).json({ message: 'Blog post deleted successfully' });
};
