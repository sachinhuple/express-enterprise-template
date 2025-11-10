import { randomUUID } from 'crypto';

export default function traceMiddleware(req, res, next) {
  const traceId = req.headers['x-request-id'] || randomUUID();
  req.trace_id = traceId;
  res.setHeader('x-request-id', traceId);
  next();
}
