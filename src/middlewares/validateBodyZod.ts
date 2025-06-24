import type { RequestHandler } from 'express';
import type { ZodObject } from 'zod/v4';
import { z } from 'zod/v4';

const validateBodyZod =
  (zodSchema: ZodObject): RequestHandler =>
  (req, res, next) => {
    const { data, error } = zodSchema.safeParse(req.body);
    if (error) {
      next(new Error(z.prettifyError(error), { cause: 400 }));
    } else {
      req.sanitizedBody = data;
      next();
    }
  };

export default validateBodyZod;
