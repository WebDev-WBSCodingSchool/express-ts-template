import '#db';
import express from 'express';
import { errorHandler, notFoundHandler } from '#middleware';
import { blogPostRoutes } from './blog-posts/blog-posts.routes.ts';

const app = express();
const port = process.env.PORT || '3000';

app.use(express.json());

app.use('/posts', blogPostRoutes);
app.use('*splat', notFoundHandler);
app.use(errorHandler);

app.listen(port, error => {
  if (error) throw error;
  console.log(`\x1b[35mExample app listening at http://localhost:${port}\x1b[0m`);
});
