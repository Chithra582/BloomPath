import { onRequest } from "firebase-functions/v2/https";
import { readConfig } from "./config";

export const healthCheck = onRequest((_request, response) => {
  const { provider } = readConfig(process.env);
  response.json({
    status: "ok",
    provider,
    timestamp: new Date().toISOString(),
  });
});
