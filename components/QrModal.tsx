"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";

export type QrItem = { label: string; hint: string; url: string };

type Props = {
  open: boolean;
  codes: QrItem[];
  onClose: () => void;
};

export default function QrModal({ open, codes, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "Tab") {
        // Only one focusable control: keep focus inside the dialog.
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const many = codes.length > 1;

  return (
    <AnimatePresence>
      {open && codes.length > 0 && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Scan a code with your phone camera"
          className="fixed inset-0 z-[60] flex overflow-y-auto bg-ink/95 p-4 text-parchment"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          {/* m-auto centres short content and still lets tall content scroll from the top */}
          <div
            className="m-auto flex w-full max-w-6xl flex-col items-center gap-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-display text-2xl font-bold md:text-4xl">
              {many ? "Scan to take it with you" : "Scan to open the notebook"}
            </h2>
            <div
              className={`grid w-full justify-items-center gap-5 md:gap-8 ${many ? "sm:grid-cols-2" : ""}`}
            >
              {codes.map((c, i) => (
                <motion.figure
                  key={c.url}
                  className="flex flex-col items-center gap-2"
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.05 + i * 0.1 }}
                >
                  <div
                    className={`rounded-lg bg-white p-3 shadow-2xl md:p-5 ${
                      many ? "w-[min(70vw,26vh)] sm:w-[min(40vw,52vh)]" : "w-[min(80vw,52vh)]"
                    }`}
                  >
                    <QRCodeSVG
                      value={c.url}
                      size={512}
                      level="M"
                      bgColor="#FFFFFF"
                      fgColor="#2C1E16"
                      style={{ width: "100%", height: "auto", display: "block" }}
                    />
                  </div>
                  <figcaption className="font-display text-lg font-bold md:text-3xl">
                    {c.label}
                  </figcaption>
                  <p className="text-sm md:text-lg">{c.hint}</p>
                  <p className="max-w-[80vw] font-num text-[11px] text-parchment/80 md:text-sm [overflow-wrap:anywhere]">
                    {c.url}
                  </p>
                </motion.figure>
              ))}
            </div>
            <p className="text-sm md:text-lg">
              Point your phone camera at a square · Esc to close
            </p>
            <button ref={closeRef} type="button" className="btn btn-light" onClick={onClose}>
              Close
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
