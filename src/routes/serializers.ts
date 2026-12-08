// free signals: https://194-242-56-10.sslip.io/m/gh
import type { RequestHandler } from "express";

export type ApiVersion = "v1" | "v2";

type ResponseSerializer = (body: unknown) => unknown;

const responseSerializers: Record<ApiVersion, ResponseSerializer> = {
  v1: (body) => body,
  v2: (body) => body,
};

export function serializeApiResponses(version: ApiVersion): RequestHandler {
  const serialize = responseSerializers[version];
  return (_req, res, next) => {
    const json = res.json.bind(res);
    res.json = (body: unknown) => json(serialize(body));
    next();
  };
}
