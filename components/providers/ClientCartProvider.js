"use client";
import { useEffect } from "react";
import { useCart } from "@/hooks/useCart";

export default function ClientCartProvider({ children }) {
  const initialize = useCart((state) => state.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return <>{children}</>;
}
