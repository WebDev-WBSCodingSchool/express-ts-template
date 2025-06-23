import type { RequestHandler } from 'express';

const addSomethingToReq: RequestHandler = (req, res, next) => {
  req.myProp = 'This is something added to the request';
  next();
};

export default addSomethingToReq;
