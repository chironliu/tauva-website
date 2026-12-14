// Public identifiers only. Never embed account credentials or API secrets.
export function trackingConfig(env: Record<string, string | undefined>) {
  const verification = env.TAUVA_GSC_VERIFICATION?.trim() ?? '';
  const id = env.TAUVA_GA4_ID?.trim() ?? '';
  if (verification && !/^[A-Za-z0-9_-]{12,128}$/.test(verification)) {
    throw new Error('Invalid TAUVA_GSC_VERIFICATION. Supply only the HTML tag content.');
  }
  if (id && !/^G-[A-Z0-9]{6,20}$/.test(id)) throw new Error('Invalid TAUVA_GA4_ID.');
  return { verification, id };
}
