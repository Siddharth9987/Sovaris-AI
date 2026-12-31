"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { EnquiryPurpose, TrackedEvent } from "@/lib/db";

export interface EnquiryModalOptions {
  purpose?: EnquiryPurpose;
  prefillWorkflow?: string;
  title?: string;
}

type ActiveModal =
  | { kind: "none" }
  | { kind: "demo" }
  | { kind: "enquiry"; options: EnquiryModalOptions }
  | { kind: "privacy" };

interface ModalContextValue {
  openDemoModal: () => void;
  openEnquiryModal: (options?: EnquiryModalOptions) => void;
  openPrivacyModal: () => void;
  closeModal: () => void;
  trackOptInEvent: (event: TrackedEvent) => Promise<void>;
  analyticsOptedIn: boolean;
  setAnalyticsOptedIn: (val: boolean) => void;
  activeModal: ActiveModal;
}

const ModalContext = createContext<ModalContextValue | null>(null);

const OPT_IN_KEY = "sovaris:count-actions";

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [activeModal, setActiveModal] = useState<ActiveModal>({ kind: "none" });
  const [analyticsOptedIn, setAnalyticsOptedInState] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(OPT_IN_KEY);
      if (stored === "yes") {
        setAnalyticsOptedInState(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setAnalyticsOptedIn = useCallback((val: boolean) => {
    setAnalyticsOptedInState(val);
    try {
      if (val) {
        window.localStorage.setItem(OPT_IN_KEY, "yes");
      } else {
        window.localStorage.removeItem(OPT_IN_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const trackOptInEvent = useCallback(
    async (event: TrackedEvent) => {
      try {
        const dnt = navigator.doNotTrack === "1";
        const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
        if (dnt || gpc) return;
        const stored = window.localStorage.getItem(OPT_IN_KEY);
        if (stored !== "yes" && !analyticsOptedIn) return;
        await fetch("/api/events", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ event, optedIn: true }),
        });
      } catch {
        // fail quietly
      }
    },
    [analyticsOptedIn]
  );

  const openDemoModal = useCallback(() => {
    setActiveModal({ kind: "demo" });
    void trackOptInEvent("demo");
  }, [trackOptInEvent]);

  const openEnquiryModal = useCallback((options: EnquiryModalOptions = {}) => {
    setActiveModal({ kind: "enquiry", options });
  }, []);

  const openPrivacyModal = useCallback(() => {
    setActiveModal({ kind: "privacy" });
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal({ kind: "none" });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeModal]);

  return (
    <ModalContext.Provider
      value={{
        openDemoModal,
        openEnquiryModal,
        openPrivacyModal,
        closeModal,
        trackOptInEvent,
        analyticsOptedIn,
        setAnalyticsOptedIn,
        activeModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModals() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModals must be used inside ModalProvider");
  }
  return ctx;
}
