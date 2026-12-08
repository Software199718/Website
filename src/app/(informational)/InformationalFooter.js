"use client";

import { usePathname } from "next/navigation";
import SiteFooter from "../SiteFooter";

export default function InformationalFooter() {
  return usePathname() === "/branch-locator" ? null : <SiteFooter />;
}
