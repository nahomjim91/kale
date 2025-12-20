"use client";
import { useEffect } from "react";
import { useCart } from "@/hooks/useCart";

export default function ClientCartProvider({ children }) {
useEffect(() => {
  useCart.getState().initialize();
}, []);



  return <>{children}</>;
}
