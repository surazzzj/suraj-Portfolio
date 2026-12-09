"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Download, FileText, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { buttonStyles } from "@/components/ui/Button";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

const noopSubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

interface ResumeActionProps {
  hasResume: boolean;
  variant?: "primary" | "secondary" | "nav";
  label?: string;
  className?: string;
}

export function ResumeAction({
  hasResume,
  variant = "secondary",
  label = "Resume",
  className,
}: ResumeActionProps) {
  const [open, setOpen] = useState(false);
  const isClient = useIsClient();

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const linkedInUrl =
    PROFILE.socials.find((s) => s.platform === "linkedin")?.href ??
    "https://linkedin.com/in/suraj-rawat-510bb1229";

  const triggerClass =
    variant === "nav"
      ? cn(
          "inline-flex h-9 items-center gap-1.5 rounded-full border border-border-strong bg-bg-card px-3.5 text-xs font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent-ink cursor-pointer",
          className
        )
      : buttonStyles(variant, "lg", className);

  if (hasResume) {
    return (
      <a
        href={`/${PROFILE.resumeFileName}`}
        download
        className={triggerClass}
      >
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  const modalPortal = isClient
    ? createPortal(
        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
              role="dialog"
              aria-modal="true"
              aria-labelledby="resume-modal-title"
              onClick={() => setOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl border border-border-strong bg-bg-card p-6 shadow-2xl sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.16em] text-accent-ink uppercase">
                      Curriculum Vitae
                    </p>
                    <h3
                      id="resume-modal-title"
                      className="font-display mt-1 text-2xl font-semibold tracking-[-0.02em] text-text-primary"
                    >
                      Resume on request
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close resume dialog"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                  A downloadable PDF version is not hosted yet. In the meantime,
                  you can review my background, projects, and KodNest training
                  directly on LinkedIn or message me there for a copy.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles("primary", "md")}
                  >
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className={buttonStyles("secondary", "md")}
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>,
        document.body
      )
    : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={triggerClass}
      >
        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </button>
      {modalPortal}
    </>
  );
}
