export function readConfig(env: NodeJS.ProcessEnv) {
  const quota = env.DAILY_QUOTA?.trim();
  const dailyQuota = quota ? Number(quota) : 5;
  if (!Number.isSafeInteger(dailyQuota) || dailyQuota < 0) {
    throw new Error("DAILY_QUOTA must be a non-negative integer");
  }

  return {
    provider: env.LLM_PROVIDER?.trim() || "gemini",
    geminiModel: env.GEMINI_MODEL?.trim() || "gemini-1.5-flash",
    dailyQuota,
  };
}
