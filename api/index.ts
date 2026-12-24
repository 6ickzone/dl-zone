import type { IncomingMessage, ServerResponse } from 'http';
import app from '../server.js';

/**
 * Vercel serverless entry point. Every /api/* request is rewritten here and
 * handled by the same Express app that runs locally.
 */
export default function handler(req: IncomingMessage, res: ServerResponse) {
  (app as unknown as (request: IncomingMessage, response: ServerResponse) => void)(req, res);
}
