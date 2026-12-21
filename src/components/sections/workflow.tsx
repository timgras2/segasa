"use client";

import { useState } from "react";
import { support } from "@/content/home";
import styles from "./examples.module.css";

function DesktopRoute() {
  return (
    <svg viewBox="0 0 1160 315" className={styles.wide} aria-hidden="true">
      <g className={styles.manual}>
        <path d="M75 248H202Q222 248 222 228V87Q222 67 242 67H418Q438 67 438 87V228Q438 248 458 248H830Q850 248 850 228V162Q850 142 870 142H966Q986 142 986 122V87Q986 67 1006 67H1085" />
        <circle cx="222" cy="124" r="7" />
        <circle cx="340" cy="67" r="7" />
        <circle cx="560" cy="248" r="7" />
        <circle cx="850" cy="186" r="7" />
        <text x="135" y="129">Find order</text>
        <text x="340" y="40">Copy tracking ID</text>
        <text x="560" y="282">Check carrier</text>
        <text x="779" y="191">Draft reply</text>
      </g>
      <g className={styles.shortcut}>
        <path id="shortcut" d="M75 248 C351 120 714 71 1085 67" />
        <text><textPath href="#shortcut" startOffset="34%"><tspan dy="-14">AI drafts a reply with a tracking link</tspan></textPath></text>
      </g>
      <circle cx="75" cy="248" r="10" />
      <circle cx="1085" cy="67" r="10" />
      <text x="4" y="288">“Where’s my order?”</text>
      <text x="1155" y="114" textAnchor="end">Review &amp; send</text>
    </svg>
  );
}

function MobileRoute() {
  return (
    <svg viewBox="0 0 288 388" className={styles.narrow} aria-hidden="true">
      <g className={styles.manual}>
        <path d="M24 50H234Q254 50 254 70V156Q254 176 234 176H137Q117 176 117 196V260Q117 280 137 280H234Q254 280 254 300V340" />
        <circle cx="254" cy="92" r="5" />
        <circle cx="254" cy="142" r="5" />
        <circle cx="117" cy="215" r="5" />
        <circle cx="190" cy="280" r="5" />
        <text x="182" y="97">Find order</text>
        <text x="165" y="147">Copy tracking ID</text>
        <text x="186" y="220">Check carrier</text>
        <text x="190" y="264">Draft reply</text>
      </g>
      <g className={styles.shortcut}>
        <path id="mobile-shortcut" d="M24 50 C24 263 102 340 254 340" />
        <text><textPath href="#mobile-shortcut" startOffset="18%"><tspan dy="19">AI drafts a reply</tspan></textPath></text>
      </g>
      <circle cx="24" cy="50" r="8" />
      <circle cx="254" cy="340" r="8" />
      <text x="8" y="24">“Where’s my order?”</text>
      <text x="276" y="375" textAnchor="end">Review &amp; send</text>
    </svg>
  );
}

export function Workflow() {
  const [assisted, setAssisted] = useState(true);
  return (
    <div className={styles.workflow} data-assisted={assisted}>
      <div className={styles.diagram} role="img" aria-label={`Where’s my order? ${assisted ? support.assisted : support.manual}`}>
        <DesktopRoute />
        <MobileRoute />
      </div>
      <div className={styles.rail}>
        <div role="group" aria-label="Compare support workflows">
          <button type="button" aria-pressed={!assisted} onClick={() => setAssisted(false)}>Manual</button>
          <button type="button" aria-pressed={assisted} onClick={() => setAssisted(true)}>With AI</button>
        </div>
        <p role="status">{assisted ? support.assisted : support.manual}</p>
      </div>
    </div>
  );
}
