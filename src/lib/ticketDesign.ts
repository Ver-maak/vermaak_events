/** Ticket artwork lives with the event's existing JSON settings. */
export const getTicketBannerUrl = (flags: unknown): string => {
  if (!flags || typeof flags !== "object" || Array.isArray(flags)) return "";
  const url = (flags as Record<string, unknown>).ticket_banner_url;
  if (typeof url !== "string") return "";
  return /^(https?:\/\/|data:image\/(png|jpeg|webp);base64,)/i.test(url) ? url : "";
};