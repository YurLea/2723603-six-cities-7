import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

import type { Middleware } from '../middleware.interface.js';
import { HttpError } from '../http-error.js';

export interface SessionUserReader {
  getUserId(req: Request): string | undefined;
}

export class CheckAnonymousMiddleware implements Middleware {
  constructor(private readonly sessions: SessionUserReader) {}

  public execute(req: Request, _res: Response, next: NextFunction): void {
    if (this.sessions.getUserId(req)) {
      throw new HttpError(
        StatusCodes.FORBIDDEN,
        'This resource is available only to anonymous users'
      );
    }

    next();
  }
}
