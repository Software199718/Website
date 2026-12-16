const whatsAppHosts = new Set(["wa.me", "api.whatsapp.com", "www.whatsapp.com", "web.whatsapp.com"]);

export function contactLinkEvent(url) {
  if (url.protocol === "tel:") return "phone_click";
  if (url.protocol !== "https:") return null;
  if (whatsAppHosts.has(url.hostname)) return "whatsapp_click";
  const googleMaps = ["www.google.com", "www.google.co.in", "maps.google.com"].includes(url.hostname);
  if ((googleMaps && /^\/maps\/(?:dir|search|place)(?:\/|$)/.test(url.pathname)) ||
      url.hostname === "maps.app.goo.gl" ||
      (url.hostname === "goo.gl" && url.pathname.startsWith("/maps/")) ||
      url.hostname === "g.page") return "branch_directions_click";
  return null;
}

export function trackWebsiteEvent(name) {
  if (typeof window === "undefined" || /^\/admin(?:\/|$)/.test(window.location.pathname)) return;
  try {
    window.dataLayer ||= [];
    const send = window.gtag || function () { window.dataLayer.push(arguments); };
    send("event", name, {
      send_to: "G-ZCN1VRN9HD",
      page_location: window.location.origin + window.location.pathname,
    });
  } catch {
    // Analytics must never block a lead request or navigation.
  }
}
