import { Schema, Document, model } from 'mongoose';

interface IBlogPostDocument extends Document {
  title: string;
  content: string;
  createdAt: Date;
}

const blogPostSchema = new Schema<IBlogPostDocument>(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    content: {
      type: String,
      required: true
    }
  },
  {
    timestamps: { createdAt: true, updatedAt: false }
  }
);

const BlogPost = model<IBlogPostDocument>('BlogPost', blogPostSchema);

export default BlogPost;
