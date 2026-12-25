import { useState } from "react";
import { pilotPath, type PilotCopy, type PilotLanguage } from "./fatherChildContent";

const buttonClass = "min-h-11 rounded-lg border-2 border-sky-700 px-5 py-2 font-semibold text-sky-800 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700";

/** Client-side only: clipboard or the device's own share sheet, always started by the visitor. */
export function PilotShare({ copy, language }: { copy: PilotCopy["mothers"]; language: PilotLanguage }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const url = new URL(pilotPath(language), window.location.href).href;
  const canShare = typeof navigator.share === "function";

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(`${copy.message}\n${url}`);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  const share = async () => {
    try {
      await navigator.share({ text: copy.message, url });
    } catch {
      // Closing the share sheet rejects the promise; nothing to report.
    }
  };

  return (
    <div>
      <p className="text-sm font-semibold text-gray-900">{copy.messageLabel}</p>
      <blockquote className="mt-2 rounded-lg border border-sky-200 bg-white p-4 text-gray-800">
        <p>{copy.message}</p>
        <p className="mt-1 break-all text-sm text-sky-800">{url}</p>
      </blockquote>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={copyText} className={buttonClass}>{copy.copy}</button>
        {canShare && <button type="button" onClick={share} className={buttonClass}>{copy.share}</button>}
      </div>
      <p role="status" className="mt-3 text-sm font-medium text-gray-900 empty:hidden">
        {status === "copied" && copy.copied}
        {status === "failed" && copy.copyFailed}
      </p>
      <p className="mt-3 text-sm text-gray-700">{copy.privacy}</p>
    </div>
  );
}
