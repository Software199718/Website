(() => {
  const layer = window.dataLayer ||= [];
  layer.push({"gtm.start": Date.now(), event: "gtm.js"});
  let started = false;
  let scheduledStart;
  const start = () => {
    if (started) return;
    started = true;
    window.clearTimeout(scheduledStart);
    document.removeEventListener("pointerdown", start, true);
    document.removeEventListener("keydown", start, true);
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=GTM-KX4TX9RJ";
    document.head.appendChild(script);
  };
  const schedule = () => {
    if (started) return;
    scheduledStart = window.setTimeout(() => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(start, {timeout: 500});
      else start();
    }, 1800);
  };
  const deferUntilLoad = ["/", "/services/sell-gold", "/services/doorstep-valuation"];
  if (!deferUntilLoad.includes(location.pathname)) {
    start();
    return;
  }
  document.addEventListener("pointerdown", start, {capture: true, passive: true});
  document.addEventListener("keydown", start, {capture: true, passive: true});
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, {once: true});
})();
