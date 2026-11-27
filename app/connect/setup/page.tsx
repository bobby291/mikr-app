
import { Suspense } from "react";
import SetupPageContent from "@/components/connect/setup-page-content";

export default function ConnectionSetupPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500/20 border-t-blue-500" />
          </div>
        }
      >
        <SetupPageContent />
      </Suspense>
    </main>
  );
}
