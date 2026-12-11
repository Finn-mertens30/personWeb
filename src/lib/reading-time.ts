/** 粗略估算阅读时间：中文约 350 字/分钟 */
export function readingTime(body: string | undefined): number | null {
  if (!body) return null;
  const chars = body.replace(/\s/g, "").length;
  return Math.max(1, Math.round(chars / 350));
}
