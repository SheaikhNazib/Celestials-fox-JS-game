"use client";
import { useEffect } from "react";

export default function HMRGuard() {
  useEffect(() => {
    function onError(event) {
      try {
        const msg = event && event.message ? event.message : "";
        if (typeof msg === "string" && msg.includes("Cannot read properties of null (reading 'removeChild')")) {
          // Prevent the error from surfacing in dev HMR while we rely on the patched helper
          event.preventDefault();
          // keep a console notice for visibility
          console.warn("Suppressed dev HMR removeChild TypeError");
        }
      } catch (e) {
        // ignore
      }
    }

    window.addEventListener("error", onError);
    return () => window.removeEventListener("error", onError);
  }, []);

  return null;
}
