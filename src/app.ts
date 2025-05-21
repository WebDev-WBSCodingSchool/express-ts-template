import express from 'express';
import '@/db';
import { blogPostRouter } from '@/routes/blogPost.routes';
import { errorHandler } from '@/middlewares/errorHandler';

const app = express();
const port = process.env.PORT || '3000';

app.use(express.json());
app.use('/blog', blogPostRouter);
app.use('*splat', () => {
  throw new Error('Not Found', { cause: { status: 404 } });
});
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
