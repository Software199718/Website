"use client";

import ErrorScene from "./ErrorScene";

export default function Error({ reset }) {
  return <ErrorScene kind="error" onRetry={reset} />;
}
