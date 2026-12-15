"use client";

import Link from "next/link";
import type { ReactNode } from "react";

/**
 * "← Back to projects" on a subpage. It is a normal link to the section on the home page, and it asks the home page
 * to resume exactly where the visitor was (NavMemory / engine readResume), so it lands where they left.
 */
export default function BackLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => {
        try {
          if (href.startsWith("/#")) sessionStorage.setItem("home-restore", "1");
        } catch {
          /* storage blocked */
        }
      }}
    >
      {children}
    </Link>
  );
}
