"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";

type Props = {
  open: boolean;
  url: string;
  onClose: () => void;
};

export default function QrModal({ open, url, onClose }: Props) {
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

  return (
    <AnimatePresence>
      {open && url && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Scan this code to open the notebook on your phone"
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 overflow-y-auto bg-ink/95 p-4 text-parchment"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <div
            className="flex w-full max-w-[92vw] flex-col items-center gap-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-display text-2xl font-bold md:text-4xl">
              Scan to open the notebook
            </h2>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="w-[min(80vw,58vh)] rounded-lg bg-white p-4 shadow-2xl md:p-6"
            >
              <QRCodeSVG
                value={url}
                size={512}
                level="M"
                bgColor="#FFFFFF"
                fgColor="#2C1E16"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </motion.div>
            <p className="font-num text-xs text-parchment/80 md:text-base [overflow-wrap:anywhere]">
              {url}
            </p>
            <p className="text-sm md:text-lg">
              Point your phone camera at the square · Esc to close
            </p>
            <button
              ref={closeRef}
              type="button"
              className="btn btn-light"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
