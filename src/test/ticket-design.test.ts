import { describe, expect, it } from "vitest";
import { getTicketBannerUrl } from "@/lib/ticketDesign";

describe("ticket banner artwork", () => {
  it("uses the banner saved on the respective event", () => {
    expect(getTicketBannerUrl({ ticket_banner_url: "https://example.com/banner.png", classification: false })).toBe("https://example.com/banner.png");
  });

  it("keeps the existing ticket design when no banner is uploaded", () => {
    expect(getTicketBannerUrl({ classification: true })).toBe("");
    expect(getTicketBannerUrl(null)).toBe("");
  });

  it("rejects executable artwork URLs", () => {
    expect(getTicketBannerUrl({ ticket_banner_url: "javascript:alert(1)" })).toBe("");
    expect(getTicketBannerUrl({ ticket_banner_url: "data:text/html;base64,PHNjcmlwdD4=" })).toBe("");
  });
});