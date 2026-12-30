"use client";

import ErrorScene from "./ErrorScene";

export default function GlobalError({ reset }) {
  return <html lang="en"><body><ErrorScene kind="error" onRetry={reset} /></body></html>;
}
