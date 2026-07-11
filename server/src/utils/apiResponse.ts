import type { Response } from "express";

type ApiSuccess<T> = {
  success: true;
  data: T;
  message?: string;
};

export const sendSuccess = <T>(res: Response, data: T, status = 200, message?: string) => {
  const payload: ApiSuccess<T> = { success: true, data };

  if (message) {
    payload.message = message;
  }

  return res.status(status).json(payload);
};
