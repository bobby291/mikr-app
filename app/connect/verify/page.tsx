
import { Suspense } from "react";
import VerifyPageContent from "@/components/connect/verify-page-content";

export default function VerifyPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-12 text-foreground sm:px-6">
      <div className="mx-auto w-full max-w-3xl">
        <Suspense
          fallback={
            <div className="flex min-h-[300px] items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500/20 border-t-blue-500" />
            </div>
          }
        >
          <VerifyPageContent />
        </Suspense>
      </div>
    </main>
  );
}
