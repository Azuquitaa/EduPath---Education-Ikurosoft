import type { NextFunction, Request, Response } from "express";

// Permite envolver controladores async.
// Si hay un error, lo manda automáticamente al errorMiddleware.
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>
) {
  return function (req: Request, res: Response, next: NextFunction) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
// Esto va a ser útil cuando más adelante consultemos base de datos.