/**
 * Thin wrapper over the Meta Pixel. Safe to call before/without the pixel:
 * if fbq never loaded, these are no-ops.
 */

type Fbq = (
  command: "track" | "trackCustom" | "init",
  event: string,
  params?: Record<string, unknown>
) => void;

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

function track(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.fbq?.("track", event, params);
}

/** Fired when a visitor opens WhatsApp or requests the counselling call. */
export function trackLead(source: string) {
  track("Lead", { content_name: "Mr. Perfect Men Wellness", source });
}

/** Fired when a visitor clicks the primary "Start My Wellness Journey" CTA. */
export function trackInitiateCheckout(source: string) {
  track("InitiateCheckout", {
    content_name: "Mr. Perfect Men Wellness",
    source,
  });
}
