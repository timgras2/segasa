"use client";

import { useState } from "react";
import { site } from "@/content/site";
import styles from "./contact.module.css";

export function CopyEmail() {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setMessage("Copied");
    } catch {
      setMessage("Select the email address to copy it manually.");
    }
  }

  return (
    <div className={styles.copy}>
      <button type="button" aria-label="Copy email address" title="Copy email address" onClick={copy}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="8" y="8" width="13" height="13" rx="3" />
          <path d="M5 16a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3h8a2 2 0 0 1 2 2" />
        </svg>
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
