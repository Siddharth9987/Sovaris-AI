"use client";

import { useEffect, useRef } from "react";
import { useModals } from "./ModalContext";

export function GuideTracker() {
  const { trackOptInEvent } = useModals();
  const sent = useRef(false);

  useEffect(() => {
    if (!sent.current) {
      sent.current = true;
      void trackOptInEvent("guide");
    }
  }, [trackOptInEvent]);

  return null;
}
