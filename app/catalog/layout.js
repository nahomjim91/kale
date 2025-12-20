import { Suspense } from "react";

export default function CatalogLayout({ children }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-ivory px-6 py-16 md:px-32 md:py-24 flex items-center justify-center">
          <p className="text-sm tracking-wider opacity-60">Loading ...</p>
        </div>
      }
    >
      {children}
    </Suspense>
  );
}
