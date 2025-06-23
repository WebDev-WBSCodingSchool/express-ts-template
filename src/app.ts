import '@/db';
import express from 'express';
import { blogPostRouter } from '@/routes';
import { addSomethingToReq, errorHandler, notFoundHandler } from '@/middlewares';

const app = express();
const port = process.env.PORT || '3000';

app.use(express.json());
app.use(addSomethingToReq);

app.use('/blog', blogPostRouter);

app.use('*splat', notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
