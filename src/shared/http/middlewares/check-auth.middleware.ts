import type { NextFunction, Request, Response } from 'express';

import type { Middleware } from '../middleware.interface.js';

export interface SessionTokenReader {
  requireUserId(req: Request): string;
}

export class CheckAuthMiddleware implements Middleware {
  constructor(private readonly sessions: SessionTokenReader) {}

  public execute(req: Request, res: Response, next: NextFunction): void {
    res.locals.userId = this.sessions.requireUserId(req);

    next();
  }
}
