"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import EnquireModal from "./EnquireModal";

type EnquiryContextValue = {
  openEnquiry: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

/** Lets any section (navbar, hero, CTA, footer) open the shared lead form. */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openEnquiry = useCallback(() => setIsOpen(true), []);
  const closeEnquiry = useCallback(() => setIsOpen(false), []);

  return (
    <EnquiryContext.Provider value={{ openEnquiry }}>
      {children}
      <EnquireModal isOpen={isOpen} onClose={closeEnquiry} />
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  }
  return context;
}
