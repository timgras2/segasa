"use client";

import { useEffect } from "react";

interface RedirectProps {
  to: string;
}

/**
 * Client-side redirect for static export.
 * Server-side permanentRedirect() is not compatible with output: 'export'.
 */
export function Redirect({ to }: RedirectProps) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);

  return (
    <main id="main-content" style={{ padding: "2rem", textAlign: "center" }}>
      <p>
        Redirecting to <a href={to}>{to}</a>…
      </p>
    </main>
  );
}
